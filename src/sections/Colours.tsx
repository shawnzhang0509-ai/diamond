import { Rule } from '@/components/Emblem';
import Gem from '@/components/Gem';
import { JEWELRY } from '@/data/jewelry';
import { STONES, type Stone } from '@/data/jewel';
import { useLang, usePick } from '@/i18n';

/** Colour Collection：五颗刻面宝石，点一颗就跳到下面只看这种颜色。 */
export default function Colours({ stone, onPick }: { stone: Stone | 'all'; onPick: (s: Stone) => void }) {
  const { lang } = useLang();
  const pick = usePick();
  return (
    <section id="colours" className="scroll-mt-16 bg-sand/60 py-20">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <p className="text-[11px] tracking-[0.45em] text-ink/60">TULAE</p>
        <h2 className="mt-3 font-display text-3xl tracking-[0.2em] text-ink sm:text-4xl">{pick('彩宝系列', 'COLOUR COLLECTION')}</h2>
        <Rule className="mx-auto mt-5" />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {STONES.map((s, i) => {
            const n = JEWELRY.filter((j) => j.stone === s.id).length;
            const on = stone === s.id;
            return (
              <button
                key={s.id}
                onClick={() => {
                  onPick(s.id);
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group relative flex flex-col items-center border bg-cream px-3 pt-8 pb-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(43,36,33,.25)] ${
                  on ? 'border-gold shadow-[0_14px_30px_-12px_rgba(43,36,33,.25)]' : 'border-ink/10'
                } ${i === STONES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <Gem stone={s.id} className="h-20 w-20 transition duration-500 group-hover:scale-110" />
                <span className="mt-5 font-display text-[15px] tracking-[0.35em] text-ink">{s.name[lang].toUpperCase()}</span>
                <span className="mt-1.5 text-[10px] tracking-[0.2em] text-ink/50">{s.mood[lang]}</span>
                <span className="mt-4 block h-px w-6 bg-gold/60 transition-all duration-300 group-hover:w-12" />
                <span className="mt-3 text-[10px] tracking-[0.25em] text-gold">
                  {pick(`${n} 款`, `${n} PIECES`)} →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
