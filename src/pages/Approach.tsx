import { Link } from 'react-router';
import { ArrowLink, Crumbs } from '@/components/Bits';
import Page from '@/components/Page';

const POINTS = [
  { title: 'Colour comes first', text: 'We begin with the stone: is it a colour you notice across a table, and still want to look at up close? Cut, setting and proportion follow. If the setting shouts over the stone, we leave the piece out.' },
  { title: 'Chosen, not invented', text: 'Our pieces come from the existing lines of jewellery makers. We do not claim every design as our own. Our part is the choosing: which stone, which setting, which metal, and what does not make the edit.' },
  { title: 'Plain names', text: 'Every main stone is described as lab-grown, because it is grown rather than mined. Sterling silver, 18K gold and platinum are named on every piece, because they are not the same thing. Where we have not confirmed a material yet, the page says so.' },
  { title: 'Confirmed before you pay', text: 'Tell us which pieces you like. We write back with the exact stone, weight, metal, size, price, delivery and return terms. You decide after that.' },
];

export default function Approach() {
  return (
    <Page title="Our Approach" about="How TULAE chooses its lab-grown gemstones and diamonds: colour first, plain names, confirmed before you pay.">
      <div className="shell pb-section pt-5 lg:pt-8">
        <Crumbs trail={[{ label: 'Our Approach' }]} />
        <div className="mt-6 grid items-center gap-8 lg:mt-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h1 className="h1 italic">The Art of Selection</h1>
            <p className="mt-5 max-w-[30rem] text-[17px]">TULAE is a small edit of lab-grown gemstones and diamonds, chosen for colour, cut and how they wear. Coloured stones lead; diamonds keep them company.</p>
          </div>
          <img src="/media/art.webp" width={1500} height={1000} alt="An emerald bezel stud in yellow gold on a round of white paper" className="aspect-[3/2] w-full object-cover" />
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-2 lg:gap-y-14">
          {POINTS.map((p) => (
            <section key={p.title} className="border-t border-ink/25 pt-5">
              <h2 className="font-display text-[26px] font-light tracking-[.02em]">{p.title}</h2>
              <p className="mt-3 max-w-[34rem]">{p.text}</p>
            </section>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-2 lg:mt-20">
          <Link to="/coloured-gemstones" className="btn">Explore gemstones</Link>
          <ArrowLink to="/contact">Ask us a question</ArrowLink>
        </div>
      </div>
    </Page>
  );
}
