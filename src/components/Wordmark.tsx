/** The TULAE wordmark, drawn for this site in the proportions of the key visual: full stems, thin arms. */
export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 144 24" className={className} fill="currentColor" role="img" aria-label="TULAE">
      <path d="M0 .2h21v1.5h-9.2V24H9.2V1.7H0zM32.7.2h2.6v13.6c0 5.9 3 8.7 8 8.7s7.9-2.8 7.9-8.7V.2h1.5v13.6c0 6.9-3.7 10.4-9.7 10.4s-10.3-3.5-10.3-10.4zM67 .2h2.6v22.3h12V24H67zM102.2 0h2.1l10.2 24h-2.9l-3.2-7.7H96.1L92.9 24h-1.6zm.3 2.4-5.7 12.4h11zM127.4.2h16v1.5H130v9h10.6v1.5H130v10.3h13.6V24h-16.2z" />
    </svg>
  );
}
