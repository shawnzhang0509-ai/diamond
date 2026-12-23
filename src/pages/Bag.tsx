import { Link } from 'react-router';
import { Minus, Plus } from 'lucide-react';
import ContactLinks from '@/components/ContactLinks';
import Page from '@/components/Page';
import Pic from '@/components/Pic';
import { enquiry, lineDetail, useBag } from '@/lib/bag';
import { money, optionPrice } from '@/lib/money';

export default function Bag() {
  const { lines, setQty } = useBag();
  const priced = lines.every((l) => l.detail.price);
  const total = lines.reduce((n, l) => n + (l.detail.price ?? 0) * l.qty, 0);

  if (!lines.length) {
    return (
      <Page title="Bag" className="shell pb-section pt-16 text-center lg:pt-24">
        <h1 className="h2">Your bag is empty</h1>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <Link to="/coloured-gemstones" className="btn">Explore gemstones</Link>
          <Link to="/lab-grown-diamonds" className="link"><span>Discover diamonds</span></Link>
        </div>
      </Page>
    );
  }

  return (
    <Page title="Bag" className="shell pb-section pt-8 lg:pt-12">
      <h1 className="font-display text-[clamp(34px,3.9vw,56px)] font-light leading-[1.12]">{priced ? 'Your bag' : 'Your enquiry bag'}</h1>
      <div className="mt-6 grid gap-10 lg:mt-9 lg:grid-cols-[1fr_380px] lg:gap-16">
        <ul className="border-t">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-4 border-b py-5 lg:gap-6">
              <Link to={`/product/${l.piece.slug}`} className="w-24 shrink-0 lg:w-28"><Pic photo={l.piece.photos[0]} sizes="112px" /></Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="lg:flex lg:justify-between lg:gap-6">
                  <h2 className="font-sans text-[15px] font-medium leading-snug"><Link to={`/product/${l.piece.slug}`} className="hover:underline hover:underline-offset-4">{l.piece.name}</Link></h2>
                  <p className="mt-1 shrink-0 text-[15px] lg:mt-0">{optionPrice(l.detail)}</p>
                </div>
                <p className="mt-1.5 text-[14px] leading-snug text-quiet">{lineDetail(l)}</p>
                <div className="mt-auto flex items-center gap-5 pt-3">
                  <div className="flex items-center rounded border bg-paper">
                    <button type="button" aria-label={`One fewer ${l.piece.name}`} disabled={l.qty < 2} onClick={() => setQty(l.key, l.qty - 1)} className="grid size-11 place-items-center disabled:opacity-30"><Minus className="size-4" strokeWidth={1.4} /></button>
                    <span aria-live="polite" className="w-6 text-center text-[15px]">{l.qty}</span>
                    <button type="button" aria-label={`One more ${l.piece.name}`} disabled={l.qty > 8} onClick={() => setQty(l.key, l.qty + 1)} className="grid size-11 place-items-center disabled:opacity-30"><Plus className="size-4" strokeWidth={1.4} /></button>
                  </div>
                  <button type="button" onClick={() => setQty(l.key, 0)} aria-label={`Remove ${l.piece.name}`} className="min-h-11 text-[14px] underline underline-offset-4">Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="self-start lg:sticky lg:top-[96px]">
          <h2 className="h3">Send us your list</h2>
          <p className="mb-5 mt-2 text-[15px] text-quiet">This is an enquiry, not an order. We reply with the price, availability, delivery and return terms. You pay nothing until you agree to them.</p>
          {priced && <p className="mb-5 flex justify-between border-y py-4"><span>Total before delivery</span><span className="font-medium">{money(total)}</span></p>}
          <ContactLinks text={enquiry(lines)} copy />
        </aside>
      </div>
    </Page>
  );
}
