import { useState } from 'react';
import { Rule } from '@/components/Emblem';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { JEWELRY } from '@/data/jewelry';
import { KINDS, METALS, STONES, type Jewel, type Kind, type Stone } from '@/data/jewel';
import { useLang, usePick } from '@/i18n';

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

/** 全部首饰：按颜色、品类筛；点开看两张图和每个规格。价格留空的显示「询价」。 */
export default function Collection({ stone, setStone }: { stone: Stone | 'all'; setStone: (s: Stone | 'all') => void }) {
  const { lang } = useLang();
  const pick = usePick();
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [open, setOpen] = useState<Jewel | null>(null);
  // 彩宝在前（品牌主打颜色），白钻在后
  const items = [...JEWELRY].sort((a, b) => ORDER.indexOf(a.stone) - ORDER.indexOf(b.stone)).filter((j) => (stone === 'all' || j.stone === stone) && (kind === 'all' || j.kind === kind));

  const chip = (on: boolean) =>
    `whitespace-nowrap px-4 py-2 text-[11px] tracking-[0.2em] transition ${on ? 'bg-ink text-cream' : 'text-ink/60 hover:text-ink'}`;

  return (
    <section id="collection" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <div className="mb-10 text-center">
        <p className="text-[11px] tracking-[0.45em] text-ink/60">JEWELLERY FOR A BRIGHTER TOMORROW</p>
        <h2 className="mt-3 font-display text-3xl tracking-[0.2em] text-ink sm:text-4xl">{pick('全部首饰', 'THE COLLECTION')}</h2>
        <Rule className="mx-auto mt-5" />
      </div>

      <div className="-mx-5 mb-2 flex justify-start gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:justify-center">
        <button className={chip(stone === 'all')} onClick={() => setStone('all')}>{pick('全部颜色', 'ALL')}</button>
        {STONES.map((s) => (
          <button key={s.id} className={`${chip(stone === s.id)} flex items-center gap-2`} onClick={() => setStone(s.id)}>
            <span className="h-2.5 w-2.5 rounded-full ring-1 ring-ink/15" style={{ background: s.color }} />
            {s.name[lang].toUpperCase()}
          </button>
        ))}
      </div>
      <div className="-mx-5 mb-10 flex justify-start gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:justify-center">
        <button className={chip(kind === 'all')} onClick={() => setKind('all')}>{pick('全部品类', 'ALL TYPES')}</button>
        {KINDS.map((k) => (
          <button key={k.id} className={chip(kind === k.id)} onClick={() => setKind(k.id)}>{k.name[lang].toUpperCase()}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
        {items.map((j) => (
          <button key={j.id} onClick={() => setOpen(j)} className="group text-left">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <img src={j.images[0]} alt={j[lang === 'zh' ? 'cn' : 'en']} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              {j.images[1] && (
                <img src={j.images[1]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
              )}
            </div>
            <p className="mt-3 flex items-center gap-2 text-[10px] tracking-[0.25em] text-ink/50">
              <span className="h-2 w-2 rounded-full ring-1 ring-ink/15" style={{ background: stoneOf(j.stone).color }} />
              {stoneOf(j.stone).name[lang].toUpperCase()}
            </p>
            <h3 className="mt-1.5 font-display text-lg leading-snug text-ink">{lang === 'zh' ? j.cn : j.en}</h3>
            <p className="mt-1 text-[12px] text-ink/55">
              {uniq(j.variants.map((v) => METALS[v.metal][lang])).join(' · ')}
            </p>
            <p className="mt-1 flex items-baseline justify-between text-[12px]">
              <span className="text-ink/55">{carats(j)}</span>
              <span className="tracking-[0.15em] text-gold">{j.variants.find((v) => v.price)?.price || pick('询价', 'ENQUIRE')}</span>
            </p>
          </button>
        ))}
      </div>
      {!items.length && <p className="py-16 text-center text-sm text-ink/50">{pick('这个组合暂时没有，换个颜色看看', 'Nothing here yet — try another colour')}</p>}

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        {open && (
          <DialogContent className="max-h-[92vh] overflow-y-auto rounded-none border-ink/10 bg-cream p-0 sm:max-w-3xl">
            <div className="grid sm:grid-cols-2">
              <div className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:flex-col sm:overflow-visible">
                {open.images.map((src) => (
                  <img key={src} src={src} alt="" className="aspect-[4/5] w-full shrink-0 snap-center object-cover" />
                ))}
              </div>
              <div className="p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-ink/50">
                  <span className="h-2 w-2 rounded-full" style={{ background: stoneOf(open.stone).color }} />
                  {stoneOf(open.stone).name[lang].toUpperCase()} · {stoneOf(open.stone).mood[lang]}
                </p>
                <DialogTitle className="mt-3 font-display text-2xl font-normal leading-snug text-ink">{lang === 'zh' ? open.cn : open.en}</DialogTitle>
                <DialogDescription className="mt-1 font-display text-base italic text-ink/55">{lang === 'zh' ? open.en : open.cn}</DialogDescription>
                <Rule className="mt-5" />
                <p className="mt-5 text-[12px] text-ink/60">
                  {pick('尺寸', 'Size')}：{open.size === 'one size' ? pick('均码', 'One size') : pick(`圈号 ${open.size}`, `Ring size ${open.size}`)}
                </p>
                <div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                  {open.variants.map((v, i) => (
                    <div key={i} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 text-[13px]">
                      <span className="text-ink">{METALS[v.metal][lang]}</span>
                      <span className="text-right tracking-[0.1em] text-gold">{v.price || pick('询价', 'Enquire')}</span>
                      <span className="col-span-2 text-[12px] text-ink/55">
                        {[
                          v.main && pick(`主石 ${v.main}`, `Centre ${v.main}`),
                          v.side && pick(`副石 ${v.side}`, `Accents ${v.side}`),
                          pick(`金重 ${v.gold}`, `Metal ${v.gold}`),
                        ].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(null)}
                  className="mt-6 block bg-ink py-3.5 text-center text-[12px] tracking-[0.3em] text-cream transition hover:bg-ruby"
                >
                  {pick('询价这一款', 'ENQUIRE ABOUT THIS PIECE')}
                </a>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
