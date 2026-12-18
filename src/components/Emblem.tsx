/** TULAE 标志：祖母绿切面的宝石，两侧花瓣，上下光点（key visual「A symbol inspired by light」）。 */
export default function Emblem({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M41 24h18l7 8v36l-7 8H41l-7-8V32z" />
      <path d="M45 32h10l4 5v26l-4 5H45l-4-5V37z" />
      <path d="M34 50C26 40 16 40 8 50c8 10 18 10 26 0zM66 50c8-10 18-10 26 0-8 10-18 10-26 0z" />
      <path d="M50 5l4 7-4 7-4-7zM50 81l4 7-4 7-4-7z" />
    </svg>
  );
}

/** 细金线分隔，key visual 每段文字下面那一笔。 */
export function Rule({ className = '' }: { className?: string }) {
  return <span className={`block h-px w-10 bg-gold/70 ${className}`} />;
}
