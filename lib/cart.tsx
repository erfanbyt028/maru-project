"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "maru-cart";
const MAX_QTY = 99;

export type CartLine = {
  slug: string;
  optionId: string;
  quantity: number;
};

type CartContextValue = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  addItem: (slug: string, optionId: string, quantity?: number) => void;
  setQuantity: (slug: string, optionId: string, quantity: number) => void;
  removeItem: (slug: string, optionId: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function isLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as CartLine;
  return (
    typeof line.slug === "string" &&
    typeof line.optionId === "string" &&
    Number.isInteger(line.quantity) &&
    line.quantity >= 1 &&
    line.quantity <= MAX_QTY
  );
}

function clamp(quantity: number) {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QTY, Math.max(1, Math.round(quantity)));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setLines(parsed.filter(isLine));
      }
    } catch {
      setLines([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);

    function addItem(slug: string, optionId: string, quantity = 1) {
      const nextQty = clamp(quantity);
      setLines((current) => {
        const index = current.findIndex((line) => line.slug === slug && line.optionId === optionId);
        if (index === -1) return [...current, { slug, optionId, quantity: nextQty }];
        return current.map((line, lineIndex) =>
          lineIndex === index ? { ...line, quantity: clamp(line.quantity + nextQty) } : line,
        );
      });
    }

    function setQuantity(slug: string, optionId: string, quantity: number) {
      setLines((current) =>
        current.map((line) =>
          line.slug === slug && line.optionId === optionId ? { ...line, quantity: clamp(quantity) } : line,
        ),
      );
    }

    function removeItem(slug: string, optionId: string) {
      setLines((current) => current.filter((line) => !(line.slug === slug && line.optionId === optionId)));
    }

    return { ready, lines, count, addItem, setQuantity, removeItem };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart باید داخل CartProvider باشد");
  return value;
}
