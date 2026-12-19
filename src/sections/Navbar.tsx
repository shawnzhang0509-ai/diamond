import { useState } from 'react';
import { KINDS, type Kind } from '@/data/jewel';

/** 顶部一条公告 + 导航：品类直接点进商品区并筛好。 */
export default function Navbar({ onKind }: { onKind: (k: Kind | 'all') => void }) {
  const [open, setOpen] = useState(false);

  const LINKS: { href: string; label: string; kind?: Kind }[] = [
    { href: '#stones', label: 'Shop by Stone' },
    ...KINDS.map((k) => ({ href: '#collection', label: k.name.en, kind: k.id })),
    { href: '#story', label: 'Our Story' },
  ];
  const go = (kind?: Kind) => {
    if (kind) onKind(kind);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <p className="bg-ink px-5 py-2 text-center text-[12px] tracking-[0.04em] text-cream/85">
        Lab-grown rubies, sapphires, emeralds &amp; Paraíba · Ask us for a live video of any piece
      </p>
      <div className="border-b border-ink/10 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
          <a href="#top" className="font-display text-2xl tracking-[0.3em] text-ink">TULAE</a>
          <nav className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => go(l.kind)} className="text-[13px] text-ink/75 transition hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden rounded-full bg-ink px-5 py-2 text-[13px] text-cream transition hover:bg-ruby sm:block">
              Enquire
            </a>
            <button className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              <span className={`h-px w-6 bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-6 bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-ink/10 px-5 py-2 lg:hidden">
            {[...LINKS, { href: '#contact', label: 'Enquire', kind: undefined }].map((l) => (
              <a key={l.label} href={l.href} onClick={() => go(l.kind)} className="block py-3 text-[15px] text-ink/85">
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
