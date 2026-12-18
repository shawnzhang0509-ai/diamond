import Emblem, { Rule } from '@/components/Emblem';
import { BRAND } from '@/data/site';
import { usePick } from '@/i18n';

/** 第一屏，照 key visual 的左栏：TULAE / COLOUR, MADE WEARABLE / 斜体三句，右边人物和两张特写。 */
export default function Hero() {
  const pick = usePick();
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-3 px-5 pt-20 pb-6 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:pt-24">
      <div className="flex flex-col justify-center py-10 text-center lg:py-0 lg:pr-8 lg:text-left">
        <Emblem className="mx-auto mb-6 h-12 w-12 text-gold lg:mx-0" />
        <h1 className="-mr-[0.42em] font-display text-5xl tracking-[0.42em] text-ink sm:text-7xl">{BRAND.name}</h1>
        <p className="mt-4 text-[12px] tracking-[0.42em] text-ink/70">{BRAND.slogan}</p>
        <Rule className="mx-auto mt-6 lg:mx-0" />
        <p className="mt-8 font-display text-2xl italic leading-relaxed text-ink/80 sm:text-[28px]">
          {pick('培育的彩宝。', 'Lab-grown gemstones.')}
          <br />
          {pick('现代的工艺。', 'Modern craft.')}
          <br />
          {pick('更多彩的明天。', 'A more colourful tomorrow.')}
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <a href="#collection" className="w-full bg-ink px-9 py-3.5 text-[12px] tracking-[0.3em] text-cream transition hover:bg-ruby sm:w-auto">
            {pick('看全部首饰', 'SHOP THE COLLECTION')}
          </a>
          <a href="#contact" className="w-full border border-ink/30 px-9 py-3.5 text-[12px] tracking-[0.3em] text-ink transition hover:border-gold hover:text-gold sm:w-auto">
            {pick('询价 / 定制', 'ENQUIRE')}
          </a>
        </div>
      </div>

      <div className="grid h-[480px] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 sm:h-[600px] lg:h-[660px]">
        <div className="relative row-span-2 min-h-0 overflow-hidden">
          <img src="/media/brand/muse.jpg" alt={pick('佩戴红宝耳钉和项链', 'Wearing ruby studs and pendant')} className="h-full min-h-0 w-full object-cover" />
          <p className="absolute bottom-5 left-5 text-[10px] leading-5 tracking-[0.35em] text-cream/90">
            BOLD
            <br />
            TIMELESS
            <br />
            YOURS
          </p>
        </div>
        <img src="/media/brand/sapphire-ring.jpg" alt={pick('蓝宝围镶戒指', 'Sapphire halo ring')} className="h-full min-h-0 w-full object-cover" />
        <img src="/media/brand/emerald-ear.jpg" alt={pick('祖母绿耳钉', 'Emerald studs')} className="h-full min-h-0 w-full object-cover" />
      </div>
    </section>
  );
}
