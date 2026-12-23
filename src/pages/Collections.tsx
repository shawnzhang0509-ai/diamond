import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Crumbs } from '@/components/Bits';
import Page from '@/components/Page';
import { EDITS } from '@/data/edits';
import { PIECES } from '@/data/pieces';

export default function Collections() {
  return (
    <Page title="Collections" about="The Colour Edit, The Diamond Edit and Occasion Pieces by TULAE." className="shell pb-section pt-5 lg:pt-8">
      <Crumbs trail={[{ label: 'Collections' }]} />
      <h1 className="mt-4 font-display text-[clamp(34px,3.9vw,56px)] font-light leading-[1.12]">Collections</h1>
      <ul className="mt-8 space-y-10 lg:mt-10 lg:space-y-14">
        {EDITS.map((e) => (
          <li key={e.id}>
            <Link to={`/collections/${e.slug}`} className="group block">
              <span className="block overflow-hidden"><img src={`${e.art}.webp`} width={1600} height={480} alt="" className="aspect-[2] w-full object-cover object-[70%] transition-transform duration-300 group-hover:scale-[1.01] md:aspect-[10/3]" /></span>
              <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <span>
                  <span className="h2 block">{e.name}</span>
                  <span className="mt-1.5 block text-quiet">{e.line}</span>
                </span>
                <span className="link">
                  <span>View {PIECES.filter((p) => p.edits.includes(e.id)).length} pieces</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.4} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
