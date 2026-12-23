import { useEffect, type ReactNode } from 'react';

const HOME = 'Curated lab-grown gemstones and diamonds: ruby, sapphire, emerald and diamond jewellery in silver, 18K gold and platinum.';

/** Sets the tab title and description of a page. */
export default function Page({ title, about = HOME, children, className = '' }: { title?: string; about?: string; children: ReactNode; className?: string }) {
  useEffect(() => {
    document.title = title ? `${title} | TULAE` : 'TULAE | Colour, considered.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', about);
  }, [title, about]);
  return <main id="main" tabIndex={-1} className={`outline-none ${className}`}>{children}</main>;
}
