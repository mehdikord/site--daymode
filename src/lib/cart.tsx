"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { products, type Product } from "./data";

export type CartLine = { key: string; slug: string; color: string; size: string; qty: number };

type CartCtx = {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  savings: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, color: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
  hydrated: boolean;
  coupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
};

export const COUPONS: Record<string, number> = { DAYMODE10: 0.1, WELCOME: 0.15 };

const Ctx = createContext<CartCtx | null>(null);
const KEY = "daymode-cart-v1";
const WKEY = "daymode-wish-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [coupon, setCoupon] = useState<string | null>(null);

  useEffect(() => {
    try {
      const c = localStorage.getItem(KEY);
      const w = localStorage.getItem(WKEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
      if (c) setRaw(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(raw));
  }, [raw, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem(WKEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const add = useCallback((slug: string, color: string, size: string, qty = 1) => {
    const key = `${slug}__${color}__${size}`;
    setRaw((prev) => {
      const hit = prev.find((l) => l.key === key);
      if (hit) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, 9) } : l));
      return [...prev, { key, slug, color, size, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setRaw((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 9) } : l)),
    );
  }, []);
  const remove = useCallback((key: string) => setRaw((p) => p.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setRaw([]), []);
  const toggleWish = useCallback(
    (slug: string) => setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
    [],
  );

  const applyCoupon = useCallback((code: string) => {
    const c = code.trim().toUpperCase();
    if (!(c in COUPONS)) return false;
    setCoupon(c);
    return true;
  }, []);
  const removeCoupon = useCallback(() => setCoupon(null), []);

  const value = useMemo<CartCtx>(() => {
    const lines = raw
      .map((l) => ({ ...l, product: products.find((p) => p.slug === l.slug)! }))
      .filter((l) => l.product);
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
    const savings = lines.reduce((s, l) => s + ((l.product.oldPrice ?? l.product.price) - l.product.price) * l.qty, 0);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const couponDiscount = coupon ? Math.round((subtotal * COUPONS[coupon]) / 1000) * 1000 : 0;
    return {
      lines, count, subtotal, savings, open, setOpen, add, setQty, remove, clear, wishlist, toggleWish, hydrated,
      coupon, couponDiscount, applyCoupon, removeCoupon,
    };
  }, [raw, open, add, setQty, remove, clear, wishlist, toggleWish, hydrated, coupon, applyCoupon, removeCoupon]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

export const SHIPPING_FREE_FROM = 3_000_000;
export const shippingCost = (subtotal: number, method: "post" | "express" | "pickup" = "post") => {
  if (method === "pickup") return 0;
  if (method === "express") return 180_000;
  return subtotal >= SHIPPING_FREE_FROM ? 0 : 95_000;
};
