"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/types";

/* ---------- Discreet mode ----------
 * Hides product names and blurs product art, and renames the browser tab,
 * so the site can be browsed in public. Toggle with the header switch or the "D" key. */
type DiscreetCtx = { discreet: boolean; toggle: () => void };
const Discreet = createContext<DiscreetCtx>({ discreet: false, toggle: () => {} });
export const useDiscreet = () => useContext(Discreet);

/* ---------- Cart ---------- */
export type CartLine = { slug: string; name: string; discreet_name: string; price_cents: number; palette: [string, string]; qty: number };
type CartCtx = {
  lines: CartLine[];
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (p: Product) => void;
  setQty: (slug: string, qty: number) => void;
  count: number;
  subtotal: number;
};
const Cart = createContext<CartCtx | null>(null);
export const useCart = () => {
  const c = useContext(Cart);
  if (!c) throw new Error("useCart outside provider");
  return c;
};

const CART_KEY = "nocturne.cart";
const DISCREET_KEY = "nocturne.discreet";
const AGE_KEY = "nocturne.age-ok";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [discreet, setDiscreet] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ageOk, setAgeOk] = useState<boolean | null>(null);

  // hydrate from storage
  useEffect(() => {
    setDiscreet(localStorage.getItem(DISCREET_KEY) === "1");
    setAgeOk(localStorage.getItem(AGE_KEY) === "1");
    try {
      setLines(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
    } catch {
      /* ignore corrupt cart */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.discreet = discreet ? "on" : "off";
    localStorage.setItem(DISCREET_KEY, discreet ? "1" : "0");
    const real = document.title.startsWith("Notes") ? "Nocturne" : document.title;
    if (discreet) {
      document.documentElement.dataset.realTitle = real;
      document.title = "Notes";
    } else if (document.documentElement.dataset.realTitle) {
      document.title = document.documentElement.dataset.realTitle;
    }
  }, [discreet]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines]);

  const toggle = useCallback(() => setDiscreet((d) => !d), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) toggle();
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const add = useCallback((p: Product) => {
    setLines((ls) => {
      const found = ls.find((l) => l.slug === p.slug);
      if (found) return ls.map((l) => (l.slug === p.slug ? { ...l, qty: l.qty + 1 } : l));
      return [...ls, { slug: p.slug, name: p.name, discreet_name: p.discreet_name, price_cents: p.price_cents, palette: p.palette, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => (l.slug === slug ? { ...l, qty } : l))));
  }, []);

  const cart = useMemo<CartCtx>(
    () => ({
      lines,
      open,
      setOpen,
      add,
      setQty,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.price_cents, 0),
    }),
    [lines, open, add, setQty],
  );

  return (
    <Discreet.Provider value={{ discreet, toggle }}>
      <Cart.Provider value={cart}>
        {children}
        {ageOk === false && (
          <AgeGate
            onConfirm={() => {
              localStorage.setItem(AGE_KEY, "1");
              setAgeOk(true);
            }}
          />
        )}
      </Cart.Provider>
    </Discreet.Provider>
  );
}

function AgeGate({ onConfirm }: { onConfirm: () => void }) {
  return (
    <div className="agegate" role="dialog" aria-modal="true" aria-labelledby="agegate-title">
      <div className="agegate__orb" aria-hidden />
      <div className="agegate__card">
        <p className="eyebrow">Before you step inside</p>
        <h2 id="agegate-title" className="display-md">
          This space is for <em>adults</em>.
        </h2>
        <p className="muted">Please confirm you are 18 or older (or the age of majority where you live).</p>
        <div className="agegate__actions">
          <button className="btn btn--primary" onClick={onConfirm} autoFocus>
            I am 18 or older
          </button>
          <a className="btn btn--ghost" href="https://www.google.com" rel="noreferrer">
            Leave
          </a>
        </div>
      </div>
    </div>
  );
}
