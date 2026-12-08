"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PRICES, type FinishId, type Frequency, type ScentId } from "./catalog";

export type CartLine =
  | { kind: "bar"; finish: FinishId; scent: ScentId; qty: number }
  | { kind: "refill"; scent: ScentId; qty: number }
  | { kind: "subscription"; scent: ScentId; every: Frequency; qty: 1 };

type Cart = {
  lines: CartLine[];
  count: number;
  add: (line: CartLine) => void;
  remove: (index: number) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "noze-cart-v1";

const sameItem = (a: CartLine, b: CartLine) =>
  a.kind === b.kind &&
  a.scent === b.scent &&
  (a.kind !== "bar" || (b.kind === "bar" && a.finish === b.finish));

export function linePrice(line: CartLine): number {
  if (line.kind === "bar") return PRICES.barKit * line.qty;
  if (line.kind === "refill") return PRICES.refill * line.qty;
  return PRICES.refillSubscriber;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setLines(JSON.parse(saved));
    } catch {}
  }, []);

  const save = (next: CartLine[]) => {
    setLines(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  const add = (line: CartLine) => {
    if (line.kind === "subscription") {
      // One subscription per scent; a new pick replaces the old schedule.
      save([...lines.filter((l) => !(l.kind === "subscription" && l.scent === line.scent)), line]);
      return;
    }
    const i = lines.findIndex((l) => sameItem(l, line));
    if (i === -1) return save([...lines, line]);
    save(lines.map((l, j) => (j === i ? ({ ...l, qty: l.qty + line.qty } as CartLine) : l)));
  };

  const value: Cart = {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    add,
    remove: (index) => save(lines.filter((_, j) => j !== index)),
    clear: () => save([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
