import { useState } from 'react';
import Emblem from '@/components/Emblem';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Colours from '@/sections/Colours';
import Collection from '@/sections/Collection';
import Story from '@/sections/Story';
import Contact from '@/sections/Contact';
import { BRAND } from '@/data/site';
import type { Stone } from '@/data/jewel';
import { LangProvider, usePick } from '@/i18n';

/** key visual 左下角那三个圆形图标。 */
function Pillars() {
  const pick = usePick();
  const items: [React.ReactNode, string][] = [
    [<path key="l" d="M12 20c-4-3-6-7-6-11 3 0 6 1 6 4 0-3 3-4 6-4 0 4-2 8-6 11zM12 13v7" />, pick('培育宝石', 'LAB-GROWN GEMSTONES')],
    [<path key="d" d="M6 9l3-4h6l3 4-6 10zM6 9h12M10 5l-1 4 3 10 3-10-1-4" />, pick('现代工艺', 'MODERN CRAFTSMANSHIP')],
    [<path key="h" d="M12 19s-7-4.4-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 1.7C19 14.6 12 19 12 19z" />, pick('触手可及的美', 'BEAUTY WITHIN REACH')],
  ];
  return (
    <div className="mx-auto flex max-w-3xl justify-around px-5 py-10">
      {items.map(([icon, label]) => (
        <div key={label} className="flex w-28 flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/40">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className="h-7 w-7 text-ink/80">{icon}</svg>
          </span>
          <p className="mt-3 text-[10px] leading-4 tracking-[0.25em] text-ink/60">{label}</p>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  const pick = usePick();
  return (
    <footer className="bg-ruby py-14 text-center text-cream">
      <Emblem className="mx-auto h-10 w-10 text-gold" />
      <p className="mt-4 font-display text-3xl tracking-[0.45em]">{BRAND.name}</p>
      <p className="mt-2 text-[11px] tracking-[0.4em] text-cream/70">{BRAND.slogan}</p>
      <p className="mt-6 font-display text-lg italic text-cream/80">{pick(BRAND.tagline.zh, BRAND.tagline.en)}</p>
      <p className="mt-8 text-[11px] text-cream/40">
        © {new Date().getFullYear()} {BRAND.name}. {pick('版权所有', 'All rights reserved.')}
      </p>
    </footer>
  );
}

function Page() {
  const [stone, setStone] = useState<Stone | 'all'>('all');
  return (
    <div className="min-h-screen overflow-x-clip bg-cream text-ink antialiased">
      <Navbar />
      <Hero />
      <Pillars />
      <Colours stone={stone} onPick={setStone} />
      <Collection stone={stone} setStone={setStone} />
      <Story />
      <Contact />
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
