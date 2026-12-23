import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import * as Popover from '@radix-ui/react-popover';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { Crumbs } from '@/components/Bits';
import Page from '@/components/Page';
import Panel from '@/components/Panel';
import PieceCard from '@/components/PieceCard';
import { EDITS } from '@/data/edits';
import { PIECES, type Piece } from '@/data/pieces';
import { chosen, filter, groupsFor, search, sort, sortsFor, type Group } from '@/lib/shop';
import NotFound from './NotFound';

type Props = { title: string; line: string; list: Piece[]; art?: string; trail?: { to?: string; label: string }[]; about?: string };

export const NewIn = () => {
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  return q
    ? <Listing key="q" title={`“${q}”`} line="Search results" list={search(q)} trail={[{ label: 'Search' }]} />
    : <Listing title="New In" line="The first edit, led by colour." list={PIECES} art="/media/banner-new" about="New lab-grown ruby, sapphire, emerald and diamond jewellery at TULAE." />;
};
export const Coloured = () => (
  <Listing title="Coloured Gemstones" line="Lab-grown ruby, sapphire and emerald." list={PIECES.filter((p) => p.gem !== 'diamond')} art="/media/banner-colour" about="Lab-grown ruby, sapphire and emerald jewellery: earrings, necklaces, rings and bracelets." />
);
export const Diamonds = () => (
  <Listing title="Lab-Grown Diamonds" line="Quiet pieces for every day." list={PIECES.filter((p) => p.gem === 'diamond')} art="/media/banner-white" about="Lab-grown diamond studs, necklaces and bracelets in silver and 18K gold." />
);
export const Edit = () => {
  const { edit } = useParams();
  const e = EDITS.find((x) => x.slug === edit);
  if (!e) return <NotFound />;
  return <Listing key={e.id} title={e.name} line={e.line} list={PIECES.filter((p) => p.edits.includes(e.id))} art={e.art} trail={[{ to: '/collections', label: 'Collections' }, { label: e.name }]} />;
};

function Checks({ group, params, counts, toggle }: { group: Group; params: URLSearchParams; counts: Record<string, number>; toggle: (g: Group, id: string) => void }) {
  const on = chosen(params, group);
  return (
    <ul>
      {group.values.map((v) => (
        <li key={v.id}>
          <label className={`flex min-h-11 cursor-pointer items-center gap-3 text-[15px] ${counts[v.id] || on.includes(v.id) ? '' : 'text-quiet'}`}>
            <input type="checkbox" checked={on.includes(v.id)} onChange={() => toggle(group, v.id)} className="size-[18px] shrink-0 accent-ink" />
            {v.dot && <span aria-hidden className="size-4 shrink-0 rounded-full border border-ink/20" style={{ background: v.dot }} />}
            <span className="flex-1">{v.name}</span>
            <span className="text-[13px] text-quiet">{counts[v.id] ?? 0}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

function Listing({ title, line, list, art, trail, about }: Props) {
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const groups = groupsFor(list);
  const sorts = sortsFor(list);
  const by = params.get('sort') ?? '';
  const shown = sort(filter(list, groups, params), by);
  const active = groups.flatMap((g) => chosen(params, g).map((id) => ({ g, id, name: g.values.find((v) => v.id === id)?.name ?? id })));

  const change = (f: (p: URLSearchParams) => void) => setParams((old) => { const p = new URLSearchParams(old); f(p); return p; }, { replace: true, preventScrollReset: true });
  const toggle = (g: Group, id: string) => change((p) => {
    const on = chosen(p, g);
    const next = on.includes(id) ? on.filter((v) => v !== id) : [...on, id];
    if (next.length) p.set(g.key, next.join(',')); else p.delete(g.key);
  });
  const clear = () => change((p) => groups.forEach((g) => p.delete(g.key)));
  const counts = (g: Group) => {
    const rest = filter(list, groups, params, g.key);
    return Object.fromEntries(g.values.map((v) => [v.id, rest.filter((p) => g.of(p).includes(v.id)).length]));
  };
  const howMany = `${shown.length} ${shown.length === 1 ? 'piece' : 'pieces'}`;

  const sorter = (
    <label className="relative flex min-h-12 items-center gap-1.5 text-[14px]">
      <span className="text-quiet lg:text-ink">Sort:</span>
      <select value={by} onChange={(e) => change((p) => (e.target.value ? p.set('sort', e.target.value) : p.delete('sort')))} className="min-h-12 max-w-[42vw] cursor-pointer appearance-none truncate bg-transparent pr-6 [field-sizing:content] lg:max-w-none">
        {sorts.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-4" strokeWidth={1.3} />
    </label>
  );

  return (
    <Page title={title} about={about} className="pb-section">
      <div className="shell">
        <div className={art ? 'grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,43%)]' : ''}>
          <div className="pt-5 lg:pb-6 lg:pt-8">
            <Crumbs trail={trail ?? [{ label: title }]} />
            <h1 className="mt-4 font-display text-[clamp(34px,3.9vw,56px)] font-light leading-[1.12]">{title}</h1>
            <p className="mt-2 font-display text-lg font-light italic tracking-[.02em] lg:text-[21px]">{line}</p>
          </div>
          {art && <img src={`${art}.webp`} width={1600} height={480} alt="" className="hidden aspect-[10/3] w-full self-end object-cover lg:block" />}
        </div>

        <div className="mt-6 border-y lg:mt-0">
          <div className="hidden items-center justify-between lg:flex">
            <div className="flex">
              {groups.map((g) => {
                const n = chosen(params, g).length;
                return (
                  <Popover.Root key={g.key}>
                    <Popover.Trigger className="group flex min-h-[52px] items-center gap-2.5 border-r px-7 text-[14px] first:pl-0 last:border-r-0 xl:px-9">
                      {g.label}{n > 0 && <span className="grid size-5 place-items-center rounded-full bg-iris text-[12px] font-semibold">{n}</span>}
                      <ChevronDown aria-hidden className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180" strokeWidth={1.3} />
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Content align="start" sideOffset={1} className="z-30 w-[270px] border bg-paper px-5 py-3 shadow-[0_12px_30px_rgba(51,46,57,.08)] outline-none data-[state=open]:animate-in data-[state=open]:fade-in">
                        <Checks group={g} params={params} counts={counts(g)} toggle={toggle} />
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                );
              })}
            </div>
            {sorter}
          </div>
          <div className="flex items-center justify-between lg:hidden">
            {groups.length > 0 && (
              <button type="button" onClick={() => setDrawer(true)} className="flex min-h-12 flex-1 items-center gap-3 border-r text-[14px]">
                <SlidersHorizontal aria-hidden className="size-[18px]" strokeWidth={1.3} />
                Filter{active.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-iris text-[12px] font-semibold">{active.length}</span>}
              </button>
            )}
            <div className="pl-5">{sorter}</div>
          </div>
        </div>

        <div className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-1 py-2.5">
          <p role="status" className="text-[13px] text-quiet">{howMany}</p>
          {active.map(({ g, id, name }) => (
            <button key={g.key + id} type="button" onClick={() => toggle(g, id)} className="flex min-h-9 items-center gap-1.5 rounded border bg-paper px-3 text-[13px] hover:border-ink/40" aria-label={`Remove ${name}`}>
              {name}<X aria-hidden className="size-3.5" strokeWidth={1.5} />
            </button>
          ))}
          {active.length > 0 && <button type="button" onClick={clear} className="min-h-9 text-[13px] underline underline-offset-4">Clear filters</button>}
        </div>

        {shown.length ? (
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-9">
            {shown.map((p, i) => <li key={p.id}><PieceCard piece={p} eager={i < 4} /></li>)}
          </ul>
        ) : (
          <div className="py-16 text-center">
            <p className="font-display text-2xl font-light">Nothing here matches that.</p>
            {active.length > 0
              ? <button type="button" onClick={clear} className="btn mt-6">Clear filters</button>
              : <p className="mt-2 text-quiet">Try a stone, a colour or a metal.</p>}
          </div>
        )}
      </div>

      <Panel
        open={drawer}
        onOpenChange={setDrawer}
        title="Filter"
        side="left"
        footer={
          <div className="flex gap-3">
            <button type="button" onClick={clear} disabled={!active.length} className="btn-line flex-1 px-3 disabled:opacity-50">Clear</button>
            <button type="button" onClick={() => setDrawer(false)} className="btn flex-[2] px-3">Show {howMany}</button>
          </div>
        }
      >
        {groups.map((g) => (
          <fieldset key={g.key} className="border-b px-5 py-4 last:border-0">
            <legend className="float-left mb-1 w-full font-display text-[17px]">{g.label}</legend>
            <div className="clear-both"><Checks group={g} params={params} counts={counts(g)} toggle={toggle} /></div>
          </fieldset>
        ))}
      </Panel>
    </Page>
  );
}
