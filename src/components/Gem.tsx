import { useId } from 'react';
import type { Stone } from '@/data/jewel';

/** 每种宝石的切工和颜色：亮色在中心，暗色在边缘，火彩点缀。 */
const LOOK: Record<Stone, { cut: 'oval' | 'step' | 'round'; light: string; mid: string; dark: string; fire?: string }> = {
  ruby: { cut: 'oval', light: '#F2536B', mid: '#B0162F', dark: '#4A0612' },
  sapphire: { cut: 'oval', light: '#5C86F0', mid: '#1C3A9E', dark: '#08133F' },
  emerald: { cut: 'step', light: '#4FC489', mid: '#147047', dark: '#062B1A' },
  paraiba: { cut: 'oval', light: '#9FF6EE', mid: '#22B9C2', dark: '#06555E' },
  diamond: { cut: 'round', light: '#FFFFFF', mid: '#DCE3EA', dark: '#8E9AA8', fire: '#F7D9A8' },
};

const pt = (cx: number, cy: number, rx: number, ry: number, a: number) =>
  [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const;
const poly = (ps: readonly (readonly [number, number])[]) => ps.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' ');

/** 刻面宝石：椭圆 / 圆形明亮切，祖母绿用阶梯切。纯 SVG，任何尺寸都清楚。 */
export default function Gem({ stone, className = 'h-16 w-16' }: { stone: Stone; className?: string }) {
  const id = useId().replace(/:/g, '');
  const g = LOOK[stone];
  const [cx, cy] = [50, 50];
  const [rx, ry] = g.cut === 'round' ? [40, 40] : [34, 44];

  let facets: React.ReactNode;
  let outline: React.ReactNode;
  if (g.cut === 'step') {
    // 祖母绿切：三层切角长方形，一层比一层亮
    const oct = (w: number, h: number, c: number) =>
      poly([[cx - w + c, cy - h], [cx + w - c, cy - h], [cx + w, cy - h + c], [cx + w, cy + h - c], [cx + w - c, cy + h], [cx - w + c, cy + h], [cx - w, cy + h - c], [cx - w, cy - h + c]]);
    outline = <polygon points={oct(32, 42, 10)} fill={`url(#b${id})`} />;
    facets = (
      <>
        <polygon points={oct(26, 36, 8)} fill="#fff" opacity=".10" />
        <polygon points={oct(20, 30, 6)} fill="#000" opacity=".12" />
        <polygon points={oct(14, 24, 4)} fill={`url(#t${id})`} />
        {[[-32, -42, -14, -24], [32, -42, 14, -24], [-32, 42, -14, 24], [32, 42, 14, 24]].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={cx + x1 * 0.78} y1={cy + y1 * 0.86} x2={cx + x2} y2={cy + y2} stroke="#fff" strokeOpacity=".35" strokeWidth=".6" />
        ))}
        <polygon points={oct(32, 42, 10)} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
        <polygon points={oct(26, 36, 8)} fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".6" />
        <polygon points={oct(20, 30, 6)} fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".6" />
      </>
    );
  } else {
    // 明亮切：8 边台面，16 个冠部刻面，明暗交替
    const N = 16;
    const girdle = Array.from({ length: N }, (_, i) => pt(cx, cy, rx, ry, (i / N) * Math.PI * 2 - Math.PI / 2));
    const table = Array.from({ length: 8 }, (_, i) => pt(cx, cy, rx * 0.5, ry * 0.5, (i / 8) * Math.PI * 2 - Math.PI / 2 + Math.PI / 8));
    outline = <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#b${id})`} />;
    facets = (
      <>
        {girdle.map((p, i) => {
          const q = girdle[(i + 1) % N];
          const t = table[Math.floor(i / 2) % 8];
          const lit = (i + Math.floor(i / 4)) % 2 === 0;
          return <polygon key={i} points={poly([t, p, q])} fill={lit ? '#fff' : '#000'} opacity={lit ? 0.16 : 0.18} stroke="#fff" strokeOpacity=".3" strokeWidth=".5" />;
        })}
        {table.map((t, i) => {
          const u = table[(i + 1) % 8];
          const p = girdle[(i * 2 + 2) % N];
          return <polygon key={`s${i}`} points={poly([t, u, p])} fill={i % 2 ? '#fff' : '#000'} opacity=".1" stroke="#fff" strokeOpacity=".3" strokeWidth=".5" />;
        })}
        <polygon points={poly(table)} fill={`url(#t${id})`} stroke="#fff" strokeOpacity=".5" strokeWidth=".6" />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth=".8" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id={`b${id}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor={g.light} />
          <stop offset=".55" stopColor={g.mid} />
          <stop offset="1" stopColor={g.dark} />
        </radialGradient>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor={g.light} stopOpacity=".25" />
          <stop offset="1" stopColor={g.dark} stopOpacity=".2" />
        </linearGradient>
        <radialGradient id={`h${id}`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="96" rx="26" ry="3" fill="#2B2421" opacity=".12" />
      {outline}
      {facets}
      {g.fire && <circle cx="62" cy="62" r="5" fill={g.fire} opacity=".5" />}
      <ellipse cx="38" cy="30" rx="9" ry="5" fill={`url(#h${id})`} transform="rotate(-30 38 30)" />
      <circle cx="66" cy="40" r="1.6" fill="#fff" opacity=".9" />
    </svg>
  );
}
