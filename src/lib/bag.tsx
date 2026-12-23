/* eslint-disable react-refresh/only-export-components */
// The bag lives in this browser only. While prices are on request it is an enquiry list, not a checkout.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { byId, METALS, type Option, type Piece } from '@/data/pieces';
import { optionPrice } from './money';

export type Line = { id: string; option: number; size?: string; qty: number };
export type FullLine = Line & { key: string; piece: Piece; detail: Option };

const KEY = 'tulae.bag';
const keyOf = (l: Line) => `${l.id}/${l.option}/${l.size ?? ''}`;

function read(): Line[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return (raw as Line[]).filter((l) => byId(l?.id)?.options[l.option] && l.qty > 0 && l.qty < 10);
  } catch {
    return [];
  }
}

type Bag = { lines: FullLine[]; count: number; add: (l: Omit<Line, 'qty'>) => void; setQty: (key: string, qty: number) => void };
const Ctx = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      // private window: the bag lasts until the page closes
    }
  }, [lines]);

  // another tab changed it
  useEffect(() => {
    const on = (e: StorageEvent) => { if (e.key === KEY) setLines(read()); };
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, []);

  const bag = useMemo<Bag>(() => ({
    lines: lines.flatMap((l) => {
      const piece = byId(l.id);
      return piece ? [{ ...l, key: keyOf(l), piece, detail: piece.options[l.option] }] : [];
    }),
    count: lines.reduce((n, l) => n + l.qty, 0),
    add: (l) => setLines((all) => {
      const line = { ...l, qty: 1 };
      return all.some((x) => keyOf(x) === keyOf(line)) ? all.map((x) => (keyOf(x) === keyOf(line) ? { ...x, qty: Math.min(9, x.qty + 1) } : x)) : [...all, line];
    }),
    setQty: (key, qty) => setLines((all) => (qty < 1 ? all.filter((x) => keyOf(x) !== key) : all.map((x) => (keyOf(x) === key ? { ...x, qty: Math.min(9, qty) } : x)))),
  }), [lines]);

  return <Ctx.Provider value={bag}>{children}</Ctx.Provider>;
}

export function useBag() {
  const bag = useContext(Ctx);
  if (!bag) throw new Error('useBag outside BagProvider');
  return bag;
}

/** "18K White Gold · 0.5 ct · Size N" */
export const lineDetail = (l: FullLine) =>
  [METALS[l.detail.metal].short, l.detail.main && `${l.detail.main} main stone`, l.size && (l.size === UNSURE ? 'Ring size to confirm' : `Size ${l.size}`)].filter(Boolean).join(' · ');

export const UNSURE = 'Not sure';

/** The message a customer sends us from the bag. The id is the row in our own list. */
export function enquiry(lines: FullLine[]) {
  return [
    'Hello TULAE, I would like to ask about:',
    '',
    ...lines.map((l) => `- ${l.qty} x ${l.piece.name} (${l.id}), ${lineDetail(l)}, ${optionPrice(l.detail)}`),
    '',
    'Please confirm the price, availability and delivery.',
  ].join('\n');
}
