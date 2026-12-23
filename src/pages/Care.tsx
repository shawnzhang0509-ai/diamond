import TextPage from '@/components/TextPage';
import { GEM_CARE, METAL_CARE } from '@/data/care';

const Rows = ({ rows }: { rows: { name: string; text: string }[] }) => (
  <dl className="border-t">
    {rows.map((r) => <div key={r.name} className="gap-6 border-b py-4 sm:grid sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{r.name}</dt><dd className="mt-1 text-quiet sm:mt-0">{r.text}</dd></div>)}
  </dl>
);

export default function Care() {
  return (
    <TextPage title="Care" lead="Jewellery goes on last and comes off first. That one habit does most of the work.">
      <h2>Every day</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Put on perfume, hairspray and hand cream before your jewellery.</li>
        <li>Take it off for the pool, the gym, gardening and cleaning. Chlorine and bleach can damage metal.</li>
        <li>Keep pieces apart when you store them. Harder stones scratch softer ones, and chains tangle.</li>
        <li>If a stone moves or a prong catches on fabric, stop wearing the piece and have a jeweller look at it.</li>
      </ul>
      <h2>By stone</h2>
      <Rows rows={Object.values(GEM_CARE)} />
      <h2>By metal</h2>
      <Rows rows={Object.values(METAL_CARE)} />
    </TextPage>
  );
}
