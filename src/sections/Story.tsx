import { Rule } from '@/components/Emblem';
import { useLang, usePick } from '@/i18n';

const POINTS = [
  {
    en: 'LAB-GROWN',
    title: { zh: '和天然的一样', en: 'Real, not imitation' },
    desc: {
      zh: '培育红宝、蓝宝、祖母绿和钻石，成分和晶体结构跟矿里挖出来的相同，不是玻璃、锆石这类仿品。',
      en: 'Our rubies, sapphires, emeralds and diamonds share the chemistry and crystal structure of mined stones — not glass or cubic zirconia.',
    },
  },
  {
    en: 'MODERN CRAFT',
    title: { zh: '现代的工艺', en: 'Modern craftsmanship' },
    desc: {
      zh: 'S925 银、18K 金、PT950 铂金三种材质，围镶、四爪、六爪，每一颗都手工镶嵌。',
      en: 'Set by hand in sterling silver, 18K gold or platinum — halos, four-prong and six-prong settings.',
    },
  },
  {
    en: 'WITHIN REACH',
    title: { zh: '触手可及', en: 'Beauty within reach' },
    desc: {
      zh: '同样的预算，能戴上更大的克拉、更浓的颜色，日常也舍得戴。',
      en: 'The same budget buys bigger stones and richer colour — jewellery you will actually wear every day.',
    },
  },
  {
    en: 'KINDER',
    title: { zh: '更友善的选择', en: 'A kinder choice' },
    desc: {
      zh: '实验室里长出来，不开矿、不涉冲突，对地球更温柔。',
      en: 'Grown, not mined — no conflict, a lighter footprint on the planet.',
    },
  },
];

/** 关于培育：藏蓝底，key visual 里「Beauty that belongs in your everyday」那一格。 */
export default function Story() {
  const { lang } = useLang();
  const pick = usePick();
  return (
    <section id="story" className="scroll-mt-16 bg-navy py-20 text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <img src="/media/brand/flatlay.jpg" alt={pick('红宝、蓝宝与珍珠首饰', 'Ruby, sapphire and pearl jewellery')} loading="lazy" className="w-full object-cover" />
        <div>
          <p className="text-[11px] tracking-[0.45em] text-cream/60">OUR STORY</p>
          <h2 className="mt-3 font-display text-3xl italic leading-snug sm:text-4xl">
            {pick('属于你每一天的美', 'Beauty that belongs in your everyday')}
          </h2>
          <Rule className="mt-5" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {POINTS.map((p) => (
              <div key={p.en}>
                <p className="text-[10px] tracking-[0.35em] text-gold">{p.en}</p>
                <h3 className="mt-2 font-display text-xl">{p.title[lang]}</h3>
                <p className="mt-2 text-[13px] leading-6 text-cream/65">{p.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
