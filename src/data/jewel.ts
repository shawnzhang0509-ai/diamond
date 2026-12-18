// 成品首饰的类型和标签。商品本身在 jewelry.ts（由选品表生成）。

export type Stone = 'ruby' | 'sapphire' | 'emerald' | 'paraiba' | 'diamond';
export type Kind = 'earring' | 'necklace' | 'ring' | 'bracelet';
export type Metal = 's925' | '18kw' | '18ky' | 'pt950';

export type Variant = {
  metal: Metal;
  main: string | null; // 主石重，null = 无
  side: string | null; // 副石重
  gold: string;        // 金料重量
  price: string;       // 留空 = 询价
};

export type Jewel = {
  id: string;
  stone: Stone;
  kind: Kind;
  cn: string;
  en: string;
  size: string;
  images: string[];
  variants: Variant[];
};

type Label = { zh: string; en: string };

/** 颜色和寓意，跟 key visual 的 Colour Collection 一致。 */
export const STONES: { id: Stone; name: Label; mood: Label; color: string }[] = [
  { id: 'ruby', name: { zh: '红宝', en: 'Ruby' }, mood: { zh: '热烈 · 自信', en: 'Passion · Confidence' }, color: '#9B1B30' },
  { id: 'sapphire', name: { zh: '蓝宝', en: 'Sapphire' }, mood: { zh: '智慧 · 优雅', en: 'Wisdom · Elegance' }, color: '#1F3A8A' },
  { id: 'emerald', name: { zh: '祖母绿', en: 'Emerald' }, mood: { zh: '新生 · 和谐', en: 'Renewal · Harmony' }, color: '#1E6B45' },
  { id: 'paraiba', name: { zh: '帕拉伊巴', en: 'Paraíba' }, mood: { zh: '明亮 · 自由', en: 'Light · Freedom' }, color: '#2BB5B8' },
  { id: 'diamond', name: { zh: '白钻', en: 'Diamond' }, mood: { zh: '纯粹 · 恒久', en: 'Purity · Forever' }, color: '#E9E6E1' },
];

export const KINDS: { id: Kind; name: Label }[] = [
  { id: 'earring', name: { zh: '耳饰', en: 'Earrings' } },
  { id: 'necklace', name: { zh: '项链', en: 'Necklaces' } },
  { id: 'ring', name: { zh: '戒指', en: 'Rings' } },
  { id: 'bracelet', name: { zh: '手链', en: 'Bracelets' } },
];

export const METALS: Record<Metal, Label> = {
  s925: { zh: 'S925 银', en: 'Sterling Silver' },
  '18kw': { zh: '18K 白金', en: '18K White Gold' },
  '18ky': { zh: '18K 黄金', en: '18K Yellow Gold' },
  pt950: { zh: 'PT950 铂金', en: 'Platinum 950' },
};
