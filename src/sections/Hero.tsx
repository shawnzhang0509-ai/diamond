import { PHOTOS } from '@/data/site';

/** 第一屏：左边大图，右边一句话和两个按钮。 */
export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-7xl gap-8 px-5 pt-6 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-10">
      <div className="relative">
        <img src={PHOTOS.hero} alt="Emerald halo ring worn with a glass of champagne" className="aspect-[4/5] w-full object-cover lg:aspect-[5/6]" />
        <img
          src={PHOTOS.heroSmall}
          alt="Paraíba-blue pendant on silk"
          className="absolute -right-4 bottom-8 hidden aspect-[3/4] w-40 border-[6px] border-cream object-cover shadow-xl lg:block xl:-right-10 xl:w-48"
        />
      </div>
      <div className="flex flex-col justify-center lg:pl-6">
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-ruby">Lab-grown coloured gemstones</p>
        <h1 className="mt-4 font-display text-[44px] leading-[1.02] text-ink sm:text-6xl xl:text-7xl">
          Colour you'll <em>actually</em> wear.
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-7 text-ink/70">
          Rubies, sapphires, emeralds and Paraíba-blue stones, grown rather than mined and set by hand in sterling silver,
          18K gold or platinum.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#collection" className="rounded-full bg-ink px-8 py-3.5 text-[14px] text-cream transition hover:bg-ruby">
            Shop the collection
          </a>
          <a href="#stones" className="rounded-full border border-ink/25 px-8 py-3.5 text-[14px] text-ink transition hover:border-ink">
            Shop by stone
          </a>
        </div>
      </div>
    </section>
  );
}
