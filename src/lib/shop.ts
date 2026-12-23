// Search, filters and sorting. The state of a list lives in its address, so it can be shared and survives "back".
import { COLOURS, GEMS, KINDS, METALS, metalsOf, PIECES, type Piece } from '@/data/pieces';
import { CURRENCY } from '@/data/site';
import { fromPrice } from './money';

export type Group = { key: string; label: string; values: { id: string; name: string; dot?: string }[]; of: (p: Piece) => string[] };

const BANDS = [[0, 500], [500, 1000], [1000, 2500], [2500, Infinity]];
const band = (n: number) => String(BANDS.findIndex(([a, b]) => n >= a && n < b));
const bandName = ([a, b]: number[]) => (!a ? `Under ${CURRENCY} ${b}` : b === Infinity ? `${CURRENCY} ${a} and over` : `${CURRENCY} ${a} to ${b}`);

const GROUPS: Group[] = [
  { key: 'gem', label: 'Gemstone', values: Object.entries(GEMS).map(([id, name]) => ({ id, name })), of: (p) => [p.gem] },
  { key: 'colour', label: 'Colour', values: Object.entries(COLOURS).map(([id, c]) => ({ id, ...c })), of: (p) => [p.colour] },
  { key: 'metal', label: 'Metal', values: Object.entries(METALS).map(([id, m]) => ({ id, name: m.name, dot: m.dot })), of: metalsOf },
  { key: 'kind', label: 'Category', values: Object.entries(KINDS).map(([id, name]) => ({ id, name })), of: (p) => [p.kind] },
  { key: 'price', label: 'Price', values: BANDS.map((b, i) => ({ id: String(i), name: bandName(b) })), of: (p) => [band(fromPrice(p) ?? 0)] },
];

const priced = (list: Piece[]) => list.every((p) => fromPrice(p) !== undefined);

/** Only the filters that would change something in this list. Price waits until every piece has one. */
export const groupsFor = (list: Piece[]) =>
  GROUPS.filter((g) => g.key !== 'price' || priced(list))
    .map((g) => ({ ...g, values: g.values.filter((v) => list.some((p) => g.of(p).includes(v.id))) }))
    .filter((g) => g.values.length > 1);

export const chosen = (params: URLSearchParams, g: Group) => (params.get(g.key) ?? '').split(',').filter((v) => g.values.some((x) => x.id === v));

export const filter = (list: Piece[], groups: Group[], params: URLSearchParams, skip?: string) =>
  list.filter((p) => groups.every((g) => {
    const want = g.key === skip ? [] : chosen(params, g);
    return !want.length || g.of(p).some((v) => want.includes(v));
  }));

const carats = (p: Piece) => Math.max(...p.options.map((o) => parseFloat(o.main ?? o.accent ?? '0')));

export const sortsFor = (list: Piece[]) => [
  { id: '', name: 'Featured' },
  { id: 'large', name: 'Stone weight, high to low' },
  { id: 'small', name: 'Stone weight, low to high' },
  ...(priced(list) ? [{ id: 'low', name: 'Price, low to high' }, { id: 'high', name: 'Price, high to low' }] : []),
];

export function sort(list: Piece[], by: string | null) {
  const price = (p: Piece) => fromPrice(p) ?? 0;
  const how: Record<string, (a: Piece, b: Piece) => number> = {
    large: (a, b) => carats(b) - carats(a),
    small: (a, b) => carats(a) - carats(b),
    low: (a, b) => price(a) - price(b),
    high: (a, b) => price(b) - price(a),
  };
  return by && how[by] ? [...list].sort(how[by]) : list;
}

const wordsOf = (p: Piece) =>
  [p.name, p.cut, GEMS[p.gem], COLOURS[p.colour].name, KINDS[p.kind], p.colour === 'red' ? 'pink red' : '', 'lab-grown', ...metalsOf(p).map((m) => METALS[m].name)].join(' ').toLowerCase();

/** Every word has to match somewhere: "blue studs", "platinum ruby". */
export function search(q: string) {
  const words = q.toLowerCase().split(/[^a-z0-9é]+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));
  return words.length ? PIECES.filter((p) => words.every((w) => wordsOf(p).includes(w))) : [];
}
