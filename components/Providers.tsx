"use client";

import { createContext, useContext, useEffect, useState } from "react";

/* Reader preferences. Applied as data-attributes on <html> so CSS does all the work,
 * and remembered in localStorage. An inline script in layout.tsx applies them before
 * first paint to avoid a flash. */
export type Prefs = { size: 0 | 1 | 2; contrast: boolean; readable: boolean; motion: boolean };
export const DEFAULT_PREFS: Prefs = { size: 0, contrast: false, readable: false, motion: true };
import { PREFS_KEY } from "@/lib/prefs";

type Ctx = { prefs: Prefs; set: (p: Partial<Prefs>) => void; reset: () => void };
const PrefsCtx = createContext<Ctx>({ prefs: DEFAULT_PREFS, set: () => {}, reset: () => {} });
export const usePrefs = () => useContext(PrefsCtx);

export function applyPrefs(p: Prefs) {
  const d = document.documentElement.dataset;
  d.size = String(p.size);
  d.contrast = p.contrast ? "high" : "normal";
  d.readable = p.readable ? "on" : "off";
  d.motion = p.motion ? "on" : "off";
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  useEffect(() => {
    try {
      setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    applyPrefs(prefs);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
  }, [prefs]);

  return (
    <PrefsCtx.Provider
      value={{ prefs, set: (p) => setPrefs((cur) => ({ ...cur, ...p })), reset: () => setPrefs(DEFAULT_PREFS) }}
    >
      {children}
    </PrefsCtx.Provider>
  );
}
