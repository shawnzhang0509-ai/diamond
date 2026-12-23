import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { NAV } from '@/data/site';
import { useBag } from '@/lib/bag';
import Panel from './Panel';
import SearchBox from './SearchBox';
import Wordmark from './Wordmark';

const icon = 'grid size-11 place-items-center';

export default function Header() {
  const [open, setOpen] = useState<'menu' | 'search' | null>(null);
  const { count } = useBag();
  const go = useNavigate();
  const close = () => setOpen(null);

  return (
    <header className="sticky top-0 z-40 border-b bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <div className="shell grid h-14 grid-cols-[1fr_auto_1fr] items-center lg:h-[72px]">
        <button type="button" className={`${icon} -ml-3 lg:hidden`} aria-label="Menu" onClick={() => setOpen('menu')}>
          <Menu className="size-6" strokeWidth={1.2} />
        </button>
        <Link to="/" aria-label="TULAE, home" className="flex min-h-11 items-center justify-self-start">
          <Wordmark className="h-[19px] lg:h-[21px]" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 xl:gap-10">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={({ isActive }) => `flex min-h-11 items-center text-[14px] tracking-[.02em] underline-offset-8 hover:underline ${isActive ? 'underline' : ''}`}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex justify-self-end lg:gap-1">
          <button type="button" className={`${icon} hidden lg:grid`} aria-label="Search" onClick={() => setOpen('search')}>
            <Search className="size-[21px]" strokeWidth={1.3} />
          </button>
          <Link to="/bag" className={`${icon} relative -mr-3`} aria-label={count ? `Bag, ${count} ${count === 1 ? 'piece' : 'pieces'}` : 'Bag, empty'}>
            <ShoppingBag className="size-[22px]" strokeWidth={1.2} />
            {count > 0 && <span aria-hidden className="absolute right-0.5 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[11px] font-semibold leading-none text-white">{count}</span>}
          </Link>
        </div>
      </div>

      <Panel open={open === 'menu'} onOpenChange={close} title="Menu" side="left" hideTitle>
        <div className="px-5 pt-5"><SearchBox onDone={close} /></div>
        <nav aria-label="Main" className="px-5 py-4">
          <ul>
            {NAV.map((n) => (
              <li key={n.to} className="border-b">
                <Link to={n.to} onClick={close} className="flex min-h-[58px] items-center font-display text-[21px] font-light tracking-[.02em]">{n.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 text-[15px] text-quiet">
            {[['/care', 'Care'], ['/size-guide', 'Size Guide'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}><Link to={to} onClick={close} className="flex min-h-11 items-center">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </Panel>

      <Panel open={open === 'search'} onOpenChange={close} title="Search" side="top" hideTitle>
        <div className="shell pb-10"><SearchBox big onDone={(to) => { close(); if (to) go(to); }} /></div>
      </Panel>
    </header>
  );
}
