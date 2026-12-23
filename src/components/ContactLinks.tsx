import { useState } from 'react';
import { canContact, CONTACT, emailUrl, instagramUrl, whatsappUrl } from '@/data/site';

/** Ways to reach us, from site.ts. `text` = the message to send; `copy` adds a button that copies it. */
export default function ContactLinks({ text, copy }: { text: string; copy?: boolean }) {
  const [copied, setCopied] = useState<'yes' | 'no'>();
  const onCopy = () => navigator.clipboard.writeText(text).then(() => setCopied('yes'), () => setCopied('no'));
  return (
    <div className="flex flex-col gap-3">
      {CONTACT.whatsapp && <a href={whatsappUrl(text)} target="_blank" rel="noreferrer" className="btn">Send on WhatsApp</a>}
      {CONTACT.email && <a href={emailUrl(text)} className={CONTACT.whatsapp ? 'btn-line' : 'btn'}>Send by email</a>}
      {copy && <button type="button" onClick={onCopy} className="btn-line">{copied === 'yes' ? 'Copied' : 'Copy the enquiry'}</button>}
      <p role="status" className="sr-only">{copied === 'yes' ? 'Copied' : ''}</p>
      {copied === 'no' && <p className="text-[14px]">Your browser blocked copying. Select the text of this page instead.</p>}
      {CONTACT.instagram && <a href={instagramUrl()} target="_blank" rel="noreferrer" className="link self-start"><span>Instagram {CONTACT.instagram}</span></a>}
      {!canContact() && <p className="border-l-[3px] border-iris bg-paper px-4 py-3 text-[14px] text-quiet">Our WhatsApp and email will be listed here soon.</p>}
    </div>
  );
}
