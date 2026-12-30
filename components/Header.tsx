"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePrefs } from "./Providers";

const NAV = [
  { href: "/services", label: "Our services" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);

  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="logo">
          <span className="logo__mark" aria-hidden>
            <svg viewBox="0 0 36 36" width="36" height="36">
              <rect width="36" height="36" rx="9" fill="var(--brand)" />
              <path d="M8 11l4 14 4-10 4 10 4-14" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="28" cy="10" r="3" fill="#f5b8cc" />
            </svg>
          </span>
          <span>
            Within Reach
            <small>Sexual wellbeing training</small>
          </span>
        </Link>

        <button className="menu-btn" aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu((m) => !m)}>
          {menu ? "Close" : "Menu"}
        </button>

        <nav id="main-nav" className={`nav ${menu ? "nav--open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn--primary btn--sm">
            Request a proposal
          </Link>
        </nav>
      </div>
      <AccessBar />
    </header>
  );
}

function AccessBar() {
  const { prefs, set, reset } = usePrefs();
  const [open, setOpen] = useState(false);

  return (
    <div className="access">
      <div className="access__inner">
        <button className="access__toggle" aria-expanded={open} aria-controls="access-panel" onClick={() => setOpen((o) => !o)}>
          <span aria-hidden>Aa</span> Reading options
        </button>
        {open && (
          <div id="access-panel" className="access__panel" role="group" aria-label="Reading options">
            <fieldset className="seg">
              <legend>Text size</legend>
              {(["Standard", "Large", "Largest"] as const).map((l, i) => (
                <label key={l}>
                  <input type="radio" name="size" checked={prefs.size === i} onChange={() => set({ size: i as 0 | 1 | 2 })} />
                  <span>{l}</span>
                </label>
              ))}
            </fieldset>
            <label className="check">
              <input type="checkbox" checked={prefs.contrast} onChange={(e) => set({ contrast: e.target.checked })} />
              <span>High contrast</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={prefs.readable} onChange={(e) => set({ readable: e.target.checked })} />
              <span>Easier reading spacing</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={!prefs.motion} onChange={(e) => set({ motion: !e.target.checked })} />
              <span>Stop animations</span>
            </label>
            <button className="link-btn" onClick={reset}>
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
