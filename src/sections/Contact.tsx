import { CONTACT } from '@/data/site';

const ICON = 'h-6 w-6';

export default function Contact() {
  const CARDS = [
    {
      label: 'WhatsApp',
      value: CONTACT.whatsapp,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={ICON}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      value: CONTACT.email,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={ICON}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      value: CONTACT.instagram,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={ICON}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-5 py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center">
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-ink/50">Enquire</p>
        <h2 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">See it before you buy it.</h2>
        <p className="mt-5 max-w-md text-[15px] leading-7 text-ink/65">
          Message us about any piece for a price and a live video. Rings are made in your size, and every piece can be upgraded
          to 18K gold or platinum.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {CARDS.map((c) => (
          <div key={c.label} className="flex flex-col gap-4 border border-ink/10 bg-white/60 p-6 transition hover:border-ink/40">
            <span className="text-ink/70">{c.icon}</span>
            <div>
              <p className="text-[12px] text-ink/50">{c.label}</p>
              <p className="mt-1 break-all text-[14px] text-ink">{c.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
