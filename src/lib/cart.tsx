import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "../data/content";

export type CartLine = { product: Product; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartCtx>(() => {
    const add = (slug: string) => {
      const product = products.find((p) => p.slug === slug);
      if (!product || product.soldOut) return;
      setLines((prev) => {
        const existing = prev.find((l) => l.product.slug === slug);
        if (existing) {
          return prev.map((l) =>
            l.product.slug === slug ? { ...l, qty: l.qty + 1 } : l,
          );
        }
        return [...prev, { product, qty: 1 }];
      });
      setOpen(true);
    };
    const remove = (slug: string) =>
      setLines((prev) => prev.filter((l) => l.product.slug !== slug));
    const setQty = (slug: string, qty: number) => {
      if (qty < 1) return remove(slug);
      setLines((prev) =>
        prev.map((l) => (l.product.slug === slug ? { ...l, qty } : l)),
      );
    };
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      open,
      setOpen,
      add,
      remove,
      setQty,
      clear: () => setLines([]),
    };
  }, [lines, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart");
  return ctx;
}
