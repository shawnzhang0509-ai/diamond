import { CURRENCY } from '@/data/site';
import type { Option, Piece } from '@/data/pieces';

export const money = (n: number) => `${CURRENCY} ${n.toLocaleString('en-NZ')}`;
export const optionPrice = (o: Option) => (o.price ? money(o.price) : 'Price on request');

/** The lowest price of a piece, or undefined while any of its prices is still to be set. */
export const fromPrice = (p: Piece) => (p.options.every((o) => o.price) ? Math.min(...p.options.map((o) => o.price as number)) : undefined);
export const piecePrice = (p: Piece) => {
  const n = fromPrice(p);
  return n === undefined ? 'Price on request' : (p.options.length > 1 ? 'From ' : '') + money(n);
};
