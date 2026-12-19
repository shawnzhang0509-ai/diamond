import { PHOTOS } from '@/data/site';

const POINTS = [
  {
    title: 'Real, not imitation',
    desc: 'Our rubies, sapphires, emeralds and diamonds have the same chemistry and crystal structure as mined stones. No glass, no cubic zirconia.',
  },
  {
    title: 'Set by hand',
    desc: 'Sterling silver, 18K gold or platinum, in halo, four-prong and six-prong settings.',
  },
  {
    title: 'More colour for your money',
    desc: 'The same budget buys a bigger stone and a richer colour, so you can wear it every day.',
  },
  {
    title: 'Grown, not mined',
    desc: 'No mining and no conflict stones. A lighter footprint on the planet.',
  },
];

/** 关于培育：深色底，左图右文。 */
export default function Story() {
  return (
    <section id="story" className="scroll-mt-28 bg-navy text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20">
        <img src={PHOTOS.story} alt="Sapphire halo ring in its box" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-cream/55">Our story</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            Fine jewellery, <em>without the mine.</em>
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <div key={p.title} className="border-t border-cream/15 pt-5">
                <p className="text-[12px] text-cream/45">0{i + 1}</p>
                <h3 className="mt-1 font-display text-2xl">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-cream/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
