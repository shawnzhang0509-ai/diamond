import { useState } from 'react';
import Gem from '@/components/Gem';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { JEWELRY } from '@/data/jewelry';
import { KINDS, METALS, STONES, type Jewel, type Kind, type Stone } from '@/data/jewel';

const uniq = <T,>(xs: T[]) => [...new Set(xs)];
const stoneOf = (id: Stone) => STONES.find((s) => s.id === id)!;
const ORDER = STONES.map((s) => s.id);

/** 主石克拉范围：「0.5 – 1.03 ct」；只有副石的款用副石。 */
function carats(j: Jewel) {
  const xs = j.variants.map((v) => v.main ?? v.side).filter(Boolean).map((s) => parseFloat(s!));
  if (!xs.length) return '';
  const lo = Math.min(...xs), hi = Math.max(...xs);
  return lo === hi ? `${lo} ct` : `${lo} – ${hi} ct`;
}

const price = (j: Jewel) => j.variants.find((v) => v.price)?.price || 'Price on request';

/** 全部首饰：按宝石、品类筛；点开看两张图和每个规格。价格留空的显示「Price on request」。 */
export default function Collection({
  stone, setStone, kind, setKind,
}: { stone: Stone | 'all'; setStone: (s: Stone | 'all') => void; kind: Kind | 'all'; setKind: (k: Kind | 'all') => void }) {
  const [open, setOpen] = useState<Jewel | null>(null);
  // 彩宝在前（品牌主打颜色），白钻在后
  const items = [...JEWELRY].sort((a, b) => ORDER.indexOf(a.stone) - ORDER.indexOf(b.stone)).filter((j) => (stone === 'all' || j.stone === stone) && (kind === 'all' || j.kind === kind));

  const chip = (on: boolean) =>
    `flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition ${on ? 'border-ink bg-ink text-cream' : 'border-ink/15 bg-white/60 text-ink/75 hover:border-ink/50'}`;

  return (
    <section id="collection" className="scroll-mt-28 border-t border-ink/10 bg-white/40">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-ink/50">The collection</p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              {kind === 'all' ? 'All jewellery' : KINDS.find((k) => k.id === kind)!.name.en}
              {stone !== 'all' && <em className="text-ink/60"> in {stoneOf(stone).name.en.toLowerCase()}</em>}
            </h2>
          </div>
          <p className="text-[13px] text-ink/55">{items.length} pieces</p>
        </div>

        <div className="-mx-5 mb-3 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
          <button className={chip(kind === 'all')} onClick={() => setKind('all')}>All</button>
          {KINDS.map((k) => (
            <button key={k.id} className={chip(kind === k.id)} onClick={() => setKind(k.id)}>{k.name.en}</button>
          ))}
        </div>
        <div className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
          <button className={chip(stone === 'all')} onClick={() => setStone('all')}>Every stone</button>
          {STONES.map((s) => (
            <button key={s.id} className={chip(stone === s.id)} onClick={() => setStone(s.id)}>
              <Gem stone={s.id} className="h-4 w-4" />
              {s.name.en}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {items.map((j) => (
            <button key={j.id} onClick={() => setOpen(j)} className="group text-left">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <img src={j.images[0]} alt={j.en} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                {j.images[1] && (
                  <img src={j.images[1]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
                )}
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] text-ink">
                  <Gem stone={j.stone} className="h-3.5 w-3.5" />
                  {stoneOf(j.stone).name.en}
                </span>
              </div>
              <h3 className="mt-3 text-[15px] leading-snug text-ink">{j.en}</h3>
              <p className="mt-1 text-[13px] text-ink/55">
                {[uniq(j.variants.map((v) => METALS[v.metal].en)).join(' / '), carats(j)].filter(Boolean).join(' · ')}
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-ink">{price(j)}</p>
            </button>
          ))}
        </div>
        {!items.length && (
          <p className="py-16 text-center text-[15px] text-ink/55">
            Nothing in this combination yet. <button className="underline" onClick={() => { setStone('all'); setKind('all'); }}>Show everything</button>
          </p>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        {open && (
          <DialogContent className="max-h-[92vh] overflow-y-auto rounded-none border-ink/10 bg-cream p-0 sm:max-w-4xl">
            <div className="grid sm:grid-cols-2">
              <div className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:flex-col sm:overflow-visible">
                {open.images.map((src) => (
                  <img key={src} src={src} alt="" className="aspect-[3/4] w-full shrink-0 snap-center object-cover" />
                ))}
              </div>
              <div className="p-6 sm:p-9">
                <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink/55">
                  <Gem stone={open.stone} className="h-4 w-4" />
                  {stoneOf(open.stone).name.en}
                </p>
                <DialogTitle className="mt-3 font-display text-3xl font-normal leading-tight text-ink">{open.en}</DialogTitle>
                <DialogDescription className="mt-2 text-[15px] text-ink/70">{price(open)}</DialogDescription>
                <p className="mt-6 text-[13px] text-ink/60">
                  Size: {open.size === 'one size' ? 'One size' : `Ring size ${open.size}`}
                </p>
                <div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                  {open.variants.map((v, i) => (
                    <div key={i} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 text-[14px]">
                      <span className="text-ink">{METALS[v.metal].en}</span>
                      <span className="text-right text-ink/70">{v.price || 'On request'}</span>
                      <span className="col-span-2 text-[12px] text-ink/55">
                        {[v.main && `Centre stone ${v.main}`, v.side && `Accent stones ${v.side}`, `Metal ${v.gold}`].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(null)}
                  className="mt-7 block rounded-full bg-ink py-3.5 text-center text-[14px] text-cream transition hover:bg-ruby"
                >
                  Enquire about this piece
                </a>
                <p className="mt-4 text-center text-[12px] text-ink/50">We'll send a price and a live video within a day.</p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
