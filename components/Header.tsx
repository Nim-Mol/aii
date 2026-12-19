"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart, useDiscreet } from "./Providers";

export default function Header() {
  const { discreet, toggle } = useDiscreet();
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <Link href="/" className="logo" aria-label="Nocturne home">
        <span className="logo__moon" aria-hidden />
        {discreet ? "N." : "Nocturne"}
      </Link>
      <nav className="nav" aria-label="Main">
        <Link href="/shop">Shop all</Link>
        <Link href="/shop?mood=solo">Solo</Link>
        <Link href="/shop?mood=together">Together</Link>
        <Link href="/#privacy">Privacy</Link>
      </nav>
      <div className="header__actions">
        <button
          className={`switch ${discreet ? "switch--on" : ""}`}
          role="switch"
          aria-checked={discreet}
          onClick={toggle}
          title="Discreet mode hides names and imagery (shortcut: D)"
        >
          <span className="switch__track" aria-hidden>
            <span className="switch__knob" />
          </span>
          <span className="switch__label">Discreet</span>
        </button>
        <button className="bag" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} items`}>
          Bag <span className="bag__count">{count}</span>
        </button>
      </div>
    </header>
  );
}
