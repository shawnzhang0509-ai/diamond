import { useEffect, useState } from 'react';
import Emblem from '@/components/Emblem';
import { useLang, usePick } from '@/i18n';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLang();
  const pick = usePick();

  const LINKS = [
    { href: '#colours', label: pick('彩宝', 'Colours') },
    { href: '#collection', label: pick('全部首饰', 'Collection') },
    { href: '#story', label: pick('关于培育', 'Our Story') },
    { href: '#contact', label: pick('询价', 'Enquire') },
  ];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const LangSwitch = (
    <button
      onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
      className="text-[11px] tracking-[0.25em] text-ink/60 transition hover:text-gold"
      aria-label="Switch language"
    >
      {lang === 'zh' ? 'EN' : '中文'}
    </button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-ink/10 bg-cream/95 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5 text-gold">
          <Emblem className="h-8 w-8" />
          <span className="font-display text-xl tracking-[0.45em] text-ink">TULAE</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[12px] tracking-[0.2em] text-ink/70 transition hover:text-gold">
              {l.label.toUpperCase()}
            </a>
          ))}
          {LangSwitch}
        </nav>
        <div className="flex items-center gap-4 md:hidden">
          {LangSwitch}
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className={`h-px w-6 bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-ink/10 px-5 py-3 md:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm tracking-[0.15em] text-ink/80">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
