import { useState } from 'react';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Colours from '@/sections/Colours';
import Collection from '@/sections/Collection';
import Story from '@/sections/Story';
import Contact from '@/sections/Contact';
import { BRAND, CONTACT } from '@/data/site';
import { KINDS, type Kind, type Stone } from '@/data/jewel';

/** 首屏下面一行四个承诺，照 Astrid & Miyu 那种细条。 */
function Promises() {
  const items: [React.ReactNode, string, string][] = [
    [<path key="a" d="M12 3l3 4-3 14-3-14zM6 7h12M9 7l3-4 3 4" />, 'Real gemstones', 'Grown in a lab, not mined'],
    [<path key="b" d="M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0zM12 8v4l3 2" />, 'Set by hand', 'Silver, 18K gold or platinum'],
    [<path key="c" d="M3 7h12v10H3zM15 10l6-3v10l-6-3" />, 'See it first', 'A live video of any piece'],
    [<path key="d" d="M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM9.5 9 8 4h8l-1.5 5" />, 'Your ring size', 'Every ring made to fit'],
  ];
  return (
    <div className="border-y border-ink/10 bg-white/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-7 lg:grid-cols-4">
        {items.map(([icon, title, sub]) => (
          <div key={title} className="flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" className="h-7 w-7 shrink-0 text-ink/70">{icon}</svg>
            <div>
              <p className="text-[13px] font-medium text-ink">{title}</p>
              <p className="text-[12px] text-ink/55">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer({ onKind }: { onKind: (k: Kind) => void }) {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.25em]">{BRAND.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-cream/60">{BRAND.tagline}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cream/50">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {KINDS.map((k) => (
              <li key={k.id}>
                <a href="#collection" onClick={() => onKind(k.id)} className="hover:text-white">{k.name.en}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cream/50">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>{CONTACT.email}</li>
            <li>WhatsApp {CONTACT.whatsapp}</li>
            <li>Instagram {CONTACT.instagram}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/10 py-6 text-center text-[12px] text-cream/40">
        © {new Date().getFullYear()} {BRAND.name}
      </p>
    </footer>
  );
}

export default function Home() {
  const [stone, setStone] = useState<Stone | 'all'>('all');
  const [kind, setKind] = useState<Kind | 'all'>('all');
  return (
    <div className="min-h-screen overflow-x-clip bg-cream text-ink antialiased">
      <Navbar onKind={setKind} />
      <Hero />
      <Promises />
      <Colours stone={stone} onPick={setStone} />
      <Collection stone={stone} setStone={setStone} kind={kind} setKind={setKind} />
      <Story />
      <Contact />
      <Footer onKind={setKind} />
    </div>
  );
}
