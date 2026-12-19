import Gem from '@/components/Gem';
import { JEWELRY } from '@/data/jewelry';
import { STONES, type Stone } from '@/data/jewel';
import { PHOTOS } from '@/data/site';

/** Shop by Stone：每种宝石一张实拍，点了跳到下面只看这种。 */
export default function Colours({ stone, onPick }: { stone: Stone | 'all'; onPick: (s: Stone) => void }) {
  return (
    <section id="stones" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-ink/50">Shop by stone</p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Find your colour</h2>
        </div>
        <p className="max-w-sm text-[14px] leading-6 text-ink/60">Each stone has the same chemistry as one from the ground. Only the price is different.</p>
      </div>
      <div className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {STONES.map((s) => {
          const n = JEWELRY.filter((j) => j.stone === s.id).length;
          return (
            <button
              key={s.id}
              onClick={() => {
                onPick(s.id);
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group w-[44vw] shrink-0 snap-start text-left sm:w-[30vw] lg:w-auto"
            >
              <div className={`relative aspect-[3/4] overflow-hidden ${stone === s.id ? 'ring-2 ring-ink ring-offset-4 ring-offset-cream' : ''}`}>
                <img src={PHOTOS.stones[s.id]} alt={s.name.en} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: s.color }} />
              </div>
              <p className="mt-4 flex items-center gap-2 font-display text-2xl text-ink">
                <Gem stone={s.id} className="h-5 w-5" />
                {s.name.en}
              </p>
              <p className="mt-1 text-[13px] text-ink/55">
                {s.mood.en} · {n} pieces
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
