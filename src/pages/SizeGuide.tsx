import { Link } from 'react-router';
import TextPage from '@/components/TextPage';
import { RING_SIZES } from '@/data/pieces';

export default function SizeGuide() {
  return (
    <TextPage title="Size Guide" lead="Letter sizes as used in New Zealand, Australia and the United Kingdom.">
      <h2>Measure a ring you already wear</h2>
      <p>Choose one that fits the same finger. Measure straight across the inside, from edge to edge, in millimetres, and find the closest number below.</p>
      <table className="w-full max-w-md border-t text-left">
        <thead>
          <tr className="border-b text-[14px]"><th scope="col" className="py-3 font-medium">Size</th><th scope="col" className="py-3 font-medium">Inside width</th><th scope="col" className="py-3 font-medium">Inside edge, all the way round</th></tr>
        </thead>
        <tbody>
          {RING_SIZES.map((r) => <tr key={r.size} className="border-b"><th scope="row" className="py-3 font-medium">{r.size}</th><td className="py-3">{r.across.toFixed(1)} mm</td><td className="py-3">{r.around.toFixed(1)} mm</td></tr>)}
        </tbody>
      </table>
      <h2>Or measure your finger</h2>
      <p>Wrap a thin strip of paper around the base of the finger, mark where it meets, and measure the strip. Compare it with the last column. Do it at the end of the day, when hands are warm, and check that it passes over the knuckle.</p>
      <p>Between two sizes, take the larger one. Not every ring can be made in every size, so we confirm yours before you order. A local jeweller can also measure you.</p>
      <p><Link to="/contact">Ask us about sizes</Link></p>
    </TextPage>
  );
}
