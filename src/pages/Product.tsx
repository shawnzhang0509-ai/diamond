import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { Crumbs, Fold, SectionHead } from '@/components/Bits';
import Page from '@/components/Page';
import Panel from '@/components/Panel';
import Pic from '@/components/Pic';
import PieceCard from '@/components/PieceCard';
import { GEM_CARE, METAL_CARE } from '@/data/care';
import { bySlug, gemLine, KINDS, METALS, metalsOf, PIECES, RING_SIZES, soldOut, type Metal, type Piece } from '@/data/pieces';
import { UNSURE, useBag } from '@/lib/bag';
import { optionPrice } from '@/lib/money';
import NotFound from './NotFound';

export default function Product() {
  const piece = bySlug(useParams().slug);
  return piece ? <View key={piece.id} piece={piece} /> : <NotFound />;
}

function Gallery({ piece }: { piece: Piece }) {
  const { photos } = piece;
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const strip = useRef<HTMLUListElement>(null);
  const step = (n: number) => setZoom((z) => (z === null ? z : (z + n + photos.length) % photos.length));

  return (
    <div>
      <ul
        ref={strip}
        onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-2 lg:gap-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <li key={p.src} className={`w-full shrink-0 snap-center lg:w-auto ${photos.length % 2 && !i ? 'lg:col-span-2' : ''}`}>
            <button type="button" onClick={() => setZoom(i)} aria-label={`Enlarge: ${p.alt}`} className="block w-full cursor-zoom-in">
              <Pic photo={p} eager={i < 1} sizes="(min-width: 1024px) 30vw, 100vw" />
            </button>
          </li>
        ))}
      </ul>
      {photos.length > 1 && (
        <div className="mt-1 flex justify-center lg:hidden">
          {photos.map((p, i) => (
            <button key={p.src} type="button" aria-label={`Picture ${i + 1} of ${photos.length}`} aria-current={i === at} onClick={() => strip.current?.scrollTo({ left: i * strip.current.clientWidth, behavior: 'smooth' })} className="grid h-11 w-8 place-items-center">
              <span className={`size-2 rounded-full ${i === at ? 'bg-ink' : 'bg-ink/25'}`} />
            </button>
          ))}
        </div>
      )}
      <Dialog.Root open={zoom !== null} onOpenChange={() => setZoom(null)}>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
            className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-paper outline-none data-[state=open]:animate-in data-[state=open]:fade-in"
          >
            <Dialog.Title className="sr-only">{piece.name}, enlarged</Dialog.Title>
            {zoom !== null && <img src={`${photos[zoom].src}.webp`} alt={photos[zoom].alt} width={1000} height={1250} className="max-h-[100dvh] w-auto max-w-full touch-pinch-zoom object-contain" />}
            <Dialog.Close aria-label="Close" className="fixed right-2 top-2 grid size-12 place-items-center rounded-full bg-paper/80"><X className="size-6" strokeWidth={1.3} /></Dialog.Close>
            {photos.length > 1 && (
              <>
                <button type="button" aria-label="Previous picture" onClick={() => step(-1)} className="fixed bottom-4 left-4 grid size-12 place-items-center rounded-full bg-paper/80 md:bottom-1/2"><ChevronLeft className="size-6" strokeWidth={1.3} /></button>
                <button type="button" aria-label="Next picture" onClick={() => step(1)} className="fixed bottom-4 right-4 grid size-12 place-items-center rounded-full bg-paper/80 md:bottom-1/2"><ChevronRight className="size-6" strokeWidth={1.3} /></button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

const box = 'grid min-h-12 cursor-pointer place-items-center rounded border bg-paper px-2 text-center text-[15px] transition-colors duration-200 hover:border-ink/60 has-[:checked]:border-ink has-[:checked]:bg-iris has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink';

function View({ piece }: { piece: Piece }) {
  const metals = metalsOf(piece);
  const [option, setOption] = useState(0);
  const [size, setSize] = useState<string>();
  const [missing, setMissing] = useState(false);
  const [added, setAdded] = useState(false);
  const sizes = useRef<HTMLFieldSetElement>(null);
  const bag = useBag();

  const o = piece.options[option];
  const metal = METALS[o.metal];
  const weights = piece.options.map((x, i) => ({ ...x, i })).filter((x) => x.metal === o.metal);
  const isRing = piece.kind === 'rings';
  const isPair = piece.kind === 'earrings';
  const ready = !isRing || Boolean(size);
  const gone = soldOut(o);
  const stone = gemLine(piece);

  const add = () => {
    if (gone) return;
    if (!ready) {
      setMissing(true);
      sizes.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      sizes.current?.querySelector('input')?.focus({ preventScroll: true });
      return;
    }
    bag.add({ id: piece.id, option, size });
    setAdded(true);
  };
  const label = gone ? 'Sold out' : o.price ? 'Add to Bag' : 'Add to Enquiry Bag';

  const also = PIECES.filter((p) => p.id !== piece.id)
    .map((p) => ({ p, score: (p.gem === piece.gem ? 3 : 0) + (p.kind === piece.kind ? 2 : 0) + ((p.gem === 'diamond') === (piece.gem === 'diamond') ? 1 : 0) }))
    .sort((a, b) => b.score - a.score).slice(0, 4).map((x) => x.p);

  const facts: [string, string][] = [
    [isPair ? 'Main stones' : 'Main stone', `${stone}, ${piece.cut.toLowerCase()}`],
    ...(o.main ? [['Main stone weight', o.main] as [string, string]] : []),
    ...(o.accent ? [['Accent stones', piece.gem === 'diamond' ? o.accent : `${o.accent}, material confirmed before you order`] as [string, string]] : []),
    ['Metal', metal.name],
    ...(o.weight ? [['Metal weight', o.weight] as [string, string]] : []),
    ...(isPair ? [['Sold as', 'A pair'] as [string, string]] : []),
    ['Reference', piece.id.toUpperCase()],
  ];

  return (
    <Page title={piece.name} about={`${stone} ${KINDS[piece.kind].toLowerCase()} in ${metals.map((m) => METALS[m].name).join(' or ')}. ${piece.why}`}>
      <div className="shell pt-5 lg:pt-7">
        <Crumbs trail={[
          piece.gem === 'diamond' ? { to: '/lab-grown-diamonds', label: 'Lab-Grown Diamonds' } : { to: '/coloured-gemstones', label: 'Coloured Gemstones' },
          { label: piece.name },
        ]} />
        <div className="mt-4 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14 xl:gap-20">
          <Gallery piece={piece} />

          <div className="mt-2 lg:mt-0">
            <div className="lg:sticky lg:top-[96px]">
              <h1 className="font-display text-[clamp(28px,2.9vw,42px)] font-light leading-[1.15]">{piece.name}</h1>
              <p className="mt-2.5 text-quiet">{stone} <span aria-hidden className="mx-1.5 text-ink/30">|</span> {metal.short}</p>
              <p className="mt-4 text-[18px]" aria-live="polite">{optionPrice(o)}</p>

              <div className="mt-5 space-y-5 border-t pt-5">
                {metals.length > 1 ? (
                  <label className="block">
                    <span className="mb-2 block text-[14px] font-medium">Metal</span>
                    <span className="relative block">
                      <select value={o.metal} onChange={(e) => setOption(piece.options.findIndex((x) => x.metal === (e.target.value as Metal)))} className="min-h-12 w-full cursor-pointer appearance-none rounded border bg-paper px-4 pr-11 text-[15px]">
                        {metals.map((m) => <option key={m} value={m}>{METALS[m].name}</option>)}
                      </select>
                      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-4 size-4" strokeWidth={1.3} />
                    </span>
                  </label>
                ) : (
                  <p className="flex items-center gap-3 text-[15px]">
                    <span className="font-medium">Metal</span>
                    <span aria-hidden className="size-[18px] rounded-full border border-ink/20" style={{ background: metal.dot }} />
                    {metal.name}
                  </p>
                )}

                {weights.length > 1 && (
                  <fieldset>
                    <legend className="mb-2 text-[14px] font-medium">Main stone weight</legend>
                    <div className="grid grid-cols-3 gap-2.5">
                      {weights.map((w) => (
                        <label key={w.i} className={box}>
                          <input type="radio" name="weight" checked={w.i === option} onChange={() => setOption(w.i)} className="sr-only" />
                          {w.main ?? w.accent}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {isRing && (
                  <fieldset ref={sizes} aria-describedby={missing ? 'size-missing' : undefined}>
                    <legend className="float-left text-[14px] font-medium">Ring size</legend>
                    <Link to="/size-guide" className="float-right -my-2 py-2 text-[14px] underline underline-offset-4">Size guide</Link>
                    <div className="clear-both grid grid-cols-6 gap-2 pt-2.5">
                      {[...RING_SIZES.map((r) => r.size), UNSURE].map((s) => (
                        <label key={s} className={`${box} ${s === UNSURE ? 'col-span-2' : ''} ${missing ? 'border-berry' : ''}`}>
                          <input type="radio" name="size" checked={s === size} onChange={() => { setSize(s); setMissing(false); }} className="sr-only" />
                          {s}
                        </label>
                      ))}
                    </div>
                    <p id="size-missing" role="alert" className="text-[14px] font-medium text-berry">{missing && <span className="block pt-2.5">Choose a ring size first, or pick “{UNSURE}”.</span>}</p>
                    <p className="mt-2.5 text-[13px] text-quiet">We check that your size can be made before you order.</p>
                  </fieldset>
                )}

                <div>
                  <button type="button" onClick={add} disabled={gone} className="btn hidden w-full lg:flex">{label}</button>
                  <p className="flex items-center gap-3 text-[14px] text-quiet lg:mt-4">
                    <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-iris" />
                    {gone ? 'Sold out for now. Ask us if it is coming back.' : o.price ? 'Availability and delivery confirmed before you pay' : 'Price, availability and delivery confirmed before you pay'}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t">
                <Fold title="Details" open>
                  <dl className="space-y-2">
                    {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-3"><dt>{k}</dt><dd className="text-ink">{v}</dd></div>)}
                  </dl>
                  <p className="text-[13px]">Weights are the maker’s listed figures. We confirm them with you{isPair ? ', and whether they are for one stone or the pair,' : ''} before you pay.</p>
                </Fold>
                <Fold title="Delivery & Returns">
                  <p>We confirm the delivery time, the cost and the return terms in writing before you pay for anything.</p>
                </Fold>
                <Fold title="Care">
                  <p>{GEM_CARE[piece.gem].text}</p>
                  <p>{METAL_CARE[o.metal].text}</p>
                  <p><Link to="/care" className="text-ink underline underline-offset-4">Full care guide</Link></p>
                </Fold>
              </div>

              <div className="mt-7">
                <span aria-hidden className="block h-[3px] w-9 bg-iris" />
                <h2 className="mt-4 text-[13px] font-medium tracking-[.03em]">Why we selected it</h2>
                <p className="mt-2 font-display text-[19px] font-light leading-[1.5]">{piece.why}</p>
              </div>
            </div>
          </div>
        </div>

        <section className="py-section">
          <SectionHead>You may also like</SectionHead>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
            {also.map((p) => <li key={p.id}><PieceCard piece={p} /></li>)}
          </ul>
        </section>
      </div>

      <div className="sticky bottom-0 z-30 border-t bg-paper px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <button type="button" onClick={add} disabled={gone} className={ready || gone ? 'btn w-full' : 'btn-line w-full bg-paper'}>
          {ready && !gone && <ShoppingBag aria-hidden className="mr-3 size-5" strokeWidth={1.3} />}
          {ready || gone ? label : 'Choose a ring size'}
        </button>
      </div>

      <Panel
        open={added}
        onOpenChange={setAdded}
        title={o.price ? 'Added to your bag' : 'Added to your enquiry bag'}
        side="right"
        footer={
          <div className="space-y-3">
            <Link to="/bag" className="btn w-full">View bag ({bag.count})</Link>
            <button type="button" onClick={() => setAdded(false)} className="btn-line w-full">Keep looking</button>
          </div>
        }
      >
        <div className="flex gap-4 p-5">
          <span className="w-28 shrink-0"><Pic photo={{ ...piece.photos[0], alt: '' }} sizes="112px" /></span>
          <div className="text-[15px]">
            <p className="font-medium">{piece.name}</p>
            <p className="mt-1.5 text-quiet">{metal.short}</p>
            {weights.length > 1 && <p className="text-quiet">{o.main ?? o.accent}</p>}
            {size && <p className="text-quiet">{size === UNSURE ? 'Ring size to confirm' : `Size ${size}`}</p>}
            <p className="mt-1.5">{optionPrice(o)}</p>
          </div>
        </div>
      </Panel>
    </Page>
  );
}
