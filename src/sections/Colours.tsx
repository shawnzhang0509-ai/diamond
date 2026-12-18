import { Rule } from '@/components/Emblem';
import { JEWELRY } from '@/data/jewelry';
import { STONES, type Stone } from '@/data/jewel';
import { useLang, usePick } from '@/i18n';

/** Colour Collection：五种宝石，点一下就跳到下面只看这种颜色。 */
export default function Colours({ onPick }: { onPick: (s: Stone) => void }) {
  const { lang } = useLang();
  const pick = usePick();
  return (
    <section id="colours" className="scroll-mt-16 bg-sand/60 py-20">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <p className="text-[11px] tracking-[0.45em] text-ink/60">TULAE</p>
        <h2 className="mt-3 font-display text-3xl tracking-[0.2em] text-ink sm:text-4xl">{pick('彩宝系列', 'COLOUR COLLECTION')}</h2>
        <Rule className="mx-auto mt-5" />
        <div className="mt-12 grid grid-cols-3 gap-y-10 sm:grid-cols-5">
          {STONES.map((s) => {
            const n = JEWELRY.filter((j) => j.stone === s.id).length;
            return (
              <button
                key={s.id}
                onClick={() => {
                  onPick(s.id);
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex flex-col items-center"
              >
                <span
                  className="h-16 w-12 shadow-[inset_0_0_0_1px_rgba(255,255,255,.35),0_6px_14px_rgba(43,36,33,.18)] transition group-hover:-translate-y-1 [clip-path:polygon(25%_0,75%_0,100%_18%,100%_82%,75%_100%,25%_100%,0_82%,0_18%)]"
                  style={{ background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,.55), transparent 40%), ${s.color}` }}
                />
                <span className="mt-4 text-[12px] tracking-[0.3em] text-ink">{s.name[lang].toUpperCase()}</span>
                <span className="mt-1 text-[10px] tracking-[0.2em] text-ink/50">{s.mood[lang]}</span>
                <span className="mt-2 text-[10px] tracking-[0.2em] text-gold">{pick(`${n} 款`, `${n} PIECES`)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
