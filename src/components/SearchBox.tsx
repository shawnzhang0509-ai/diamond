import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Search } from 'lucide-react';
import { gemLine, METALS, metalsOf } from '@/data/pieces';
import { search } from '@/lib/shop';
import Pic from './Pic';

const TRY = ['Ruby', 'Emerald studs', 'Blue', 'Platinum', 'Necklace'];

/** Results as you type; Enter opens them as a page. */
export default function SearchBox({ big, onDone }: { big?: boolean; onDone: (to?: string) => void }) {
  const [q, setQ] = useState('');
  const go = useNavigate();
  const found = search(q);

  return (
    <div>
      <form role="search" className="flex items-center gap-3 border-b border-ink/50" onSubmit={(e) => { e.preventDefault(); if (q.trim()) { onDone(); go(`/new-in?q=${encodeURIComponent(q.trim())}`); } }}>
        <Search aria-hidden className="size-5 shrink-0" strokeWidth={1.3} />
        <input
          type="search"
          autoFocus={big}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by stone, colour or piece"
          aria-label="Search by stone, colour or piece"
          className={`min-w-0 flex-1 appearance-none bg-transparent font-display font-light placeholder:text-quiet focus-visible:outline-none ${big ? 'h-16 text-2xl' : 'h-12 text-[17px]'}`}
        />
      </form>
      <p role="status" className="sr-only">{q.trim() ? `${found.length} pieces found` : ''}</p>
      {!q.trim() && big && (
        <ul className="mt-5 flex flex-wrap gap-x-6">
          {TRY.map((t) => <li key={t}><button type="button" className="link text-quiet" onClick={() => setQ(t)}><span>{t}</span></button></li>)}
        </ul>
      )}
      {q.trim() && !found.length && <p className="mt-6 text-quiet">Nothing matches “{q.trim()}”. Try a stone, a colour or a metal.</p>}
      {q.trim() && found.length > 0 && (
        <ul className={big ? 'mt-7 grid grid-cols-3 gap-x-6 gap-y-5 xl:grid-cols-4' : 'mt-4 space-y-4'}>
          {found.slice(0, big ? 8 : 5).map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.slug}`} onClick={() => onDone()} className="flex items-center gap-4">
                <span className="w-[72px] shrink-0"><Pic photo={{ ...p.photos[0], alt: '' }} sizes="72px" /></span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium leading-snug">{p.name}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-quiet">{gemLine(p)}, {metalsOf(p).map((m) => METALS[m].short).join(' or ')}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
