import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

/** A heading with a hairline running to the edge. */
export function SectionHead({ children, to, more }: { children: string; to?: string; more?: string }) {
  return (
    <div className="mb-6 flex items-center gap-4 sm:gap-6 lg:mb-8">
      <h2 className="h2 shrink-0">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-ink/25" />
      {to && <Link to={to} className="link shrink-0"><span>{more}</span></Link>}
    </div>
  );
}

export function ArrowLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="link group">
      <span>{children}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.4} />
    </Link>
  );
}

export function Crumbs({ trail }: { trail: { to?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-quiet">
      <ol className="flex flex-wrap gap-x-2">
        {[{ to: '/', label: 'Home' }, ...trail].map((c, i, all) => (
          <li key={c.label} className="flex gap-x-2">
            {c.to && i < all.length - 1 ? <Link to={c.to} className="-my-3 py-3 hover:text-ink hover:underline hover:underline-offset-4">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
            {i < all.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Fold({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-b">
      <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-[15px] font-medium">
        {title}
        <Plus aria-hidden className="size-4 group-open:hidden" strokeWidth={1.4} />
        <Minus aria-hidden className="hidden size-4 group-open:block" strokeWidth={1.4} />
      </summary>
      <div className="space-y-3 pb-5 text-[15px] text-quiet">{children}</div>
    </details>
  );
}
