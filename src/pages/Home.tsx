import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ArrowLink, SectionHead } from '@/components/Bits';
import Page from '@/components/Page';
import PieceCard from '@/components/PieceCard';
import { pick } from '@/data/pieces';

const COLOUR_EDIT = pick('c41', 'c50', 'c37', 'c27');
const DIAMOND_EDIT = pick('w12', 'w16', 'w02', 'w18');
const BY_COLOUR = [
  { to: 'blue', name: 'Blue', img: 'blue' },
  { to: 'green', name: 'Green', img: 'green' },
  { to: 'red', name: 'Pink & Red', img: 'red' },
];

export default function Home() {
  return (
    <Page>
      <section className="relative overflow-hidden bg-[#EDE7E5]">
        <picture>
          <source media="(min-width: 768px)" srcSet="/media/hero-1600.webp 1600w, /media/hero.webp 2640w" sizes="100vw" width={2640} height={1200} />
          <img
            src="/media/hero-m.webp"
            width={1080}
            height={1680}
            fetchPriority="high"
            alt="A ruby pendant, an emerald ring and a pair of sapphire studs among curves of white paper"
            className="aspect-[9/14] w-full object-cover md:aspect-auto md:h-[clamp(380px,min(64vh,46vw),780px)] md:object-[0%_84%] lg:object-[72%_84%]"
          />
        </picture>
        <div className="absolute inset-0">
          <div className="shell flex h-full flex-col pb-6 pt-11 md:justify-center md:py-0">
            <h1 className="h1 italic">Colour, considered.</h1>
            <p className="mt-3 max-w-[19rem] font-display text-[17px] tracking-[.05em] md:mt-4 md:max-w-none lg:text-xl">Curated lab-grown gemstones &amp; diamonds.</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 md:mt-8 md:max-w-[20rem] md:gap-x-8 lg:max-w-none">
              <Link to="/coloured-gemstones" className="btn px-4 text-[14px] md:px-7 md:text-[15px]">Explore gemstones</Link>
              <Link to="/lab-grown-diamonds" className="link text-[14px] md:text-[15px]"><span>Discover diamonds</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pt-12 lg:pt-16">
        <SectionHead to="/collections/the-colour-edit" more="View all">The Colour Edit</SectionHead>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {COLOUR_EDIT.map((p) => <PieceCard key={p.id} piece={p} plain />)}
        </div>
      </section>

      <section className="shell pt-section">
        <h2 className="sr-only">Shop by colour</h2>
        <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5 lg:gap-6">
          {BY_COLOUR.map((c) => (
            <li key={c.to} className="last:col-span-2 md:last:col-span-1">
              <Link to={`/coloured-gemstones?colour=${c.to}`} className="group relative block overflow-hidden">
                <img
                  src={`/media/${c.img}.webp`}
                  width={1280}
                  height={608}
                  alt=""
                  loading="lazy"
                  className={`w-full object-cover object-right transition-transform duration-300 group-hover:scale-[1.02] md:aspect-[2.1] ${c.to === 'red' ? 'aspect-[2.1]' : 'aspect-[4/5]'}`}
                />
                <span className={`absolute left-4 lg:left-7 ${c.to === 'red' ? 'top-1/2 -translate-y-1/2' : 'top-5 md:top-1/2 md:-translate-y-1/2'}`}>
                  <span className="block font-display text-lg tracking-[.09em] lg:text-[22px]">{c.name}</span>
                  <ArrowRight aria-hidden className="mt-1.5 size-6 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.1} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell grid items-center gap-8 pt-section lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <img src="/media/art.webp" width={1500} height={1000} alt="An emerald bezel stud in yellow gold on a round of white paper" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <div className="max-w-[30rem]">
          <h2 className="h2 italic">The Art of Selection</h2>
          <p className="mt-4 text-[17px]">We start with the colour. Then the cut, the setting, the proportions, and whether you would really wear it. Every piece here comes with one line on why we chose it.</p>
          <div className="mt-4"><ArrowLink to="/our-approach">Our approach</ArrowLink></div>
        </div>
      </section>

      <section className="shell py-section">
        <SectionHead to="/lab-grown-diamonds" more="View all">The Diamond Edit</SectionHead>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {DIAMOND_EDIT.map((p) => <PieceCard key={p.id} piece={p} plain />)}
        </div>
      </section>
    </Page>
  );
}
