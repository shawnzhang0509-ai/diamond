import type { ReactNode } from 'react';
import { Crumbs } from './Bits';
import Page from './Page';

export default function TextPage({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <Page title={title} about={lead} className="shell pb-section pt-5 lg:pt-8">
      <Crumbs trail={[{ label: title }]} />
      <h1 className="mt-4 font-display text-[clamp(34px,3.9vw,56px)] font-light leading-[1.12]">{title}</h1>
      {lead && <p className="mt-4 max-w-[38rem] font-display text-xl font-light leading-[1.5] lg:text-[22px]">{lead}</p>}
      <div className="prose-page mt-8">{children}</div>
    </Page>
  );
}
