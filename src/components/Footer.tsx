import { Link } from 'react-router';
import { CONTACT, instagramUrl, NAV } from '@/data/site';
import Wordmark from './Wordmark';

const HELP = [
  { to: '/care', label: 'Care' },
  { to: '/size-guide', label: 'Size Guide' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy' },
];

const Column = ({ title, links }: { title: string; links: { to: string; label: string }[] }) => (
  <div>
    <h2 className="mb-1.5 font-sans text-[13px] font-semibold">{title}</h2>
    <ul>{links.map((l) => <li key={l.to}><Link to={l.to} className="inline-flex min-h-9 items-center text-[14px] text-quiet hover:text-ink">{l.label}</Link></li>)}</ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="border-t bg-canvas">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1fr_200px_200px] lg:py-14">
        <div className="col-span-2 lg:col-span-1">
          <Wordmark className="h-[18px]" />
          <p className="mt-5 font-display text-lg font-light italic">Colour, considered.</p>
          {CONTACT.instagram && <a href={instagramUrl()} target="_blank" rel="noreferrer" className="link mt-2 text-[14px]"><span>Instagram</span></a>}
        </div>
        <Column title="Shop" links={NAV.slice(0, 4)} />
        <Column title="Help" links={[NAV[4], ...HELP]} />
      </div>
      <p className="shell border-t py-5 text-[13px] text-quiet">© {new Date().getFullYear()} TULAE</p>
    </footer>
  );
}
