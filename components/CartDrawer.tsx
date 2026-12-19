"use client";

import { useCart, useDiscreet } from "./Providers";
import { formatPrice } from "@/lib/types";

const FREE_SHIPPING = 7500;

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal } = useCart();
  const { discreet } = useDiscreet();
  const left = Math.max(0, FREE_SHIPPING - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <>
      <div className={`scrim ${open ? "scrim--open" : ""}`} onClick={() => setOpen(false)} aria-hidden />
      <aside className={`drawer ${open ? "drawer--open" : ""}`} aria-label="Your bag" aria-hidden={!open} inert={!open}>
        <div className="drawer__head">
          <h2 className="display-sm">Your bag</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close bag">
            ✕
          </button>
        </div>

        <div className="ship">
          <p>{left > 0 ? <>You&apos;re {formatPrice(left)} from free, discreet shipping.</> : <>Free discreet shipping unlocked.</>}</p>
          <div className="ship__bar">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <div className="drawer__empty-orb" aria-hidden />
            <p className="muted">Nothing here yet. Take your time.</p>
          </div>
        ) : (
          <ul className="lines">
            {lines.map((l) => (
              <li key={l.slug} className="line">
                <span className="line__swatch" style={{ background: `radial-gradient(circle at 35% 30%, #fff8, ${l.palette[0]} 30%, ${l.palette[1]})` }} />
                <div className="line__info">
                  <strong>{discreet ? l.discreet_name : l.name}</strong>
                  <span className="muted">{formatPrice(l.price_cents)}</span>
                </div>
                <div className="qty">
                  <button onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Decrease quantity">−</button>
                  <span aria-live="polite">{l.qty}</span>
                  <button onClick={() => setQty(l.slug, l.qty + 1)} aria-label="Increase quantity">+</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="drawer__foot">
          <div className="drawer__total">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <p className="fine">Ships in plain, unbranded packaging. Billed as &ldquo;NCT Studio&rdquo;.</p>
          <button className="btn btn--primary btn--block" disabled={lines.length === 0}>
            Checkout — coming soon
          </button>
        </div>
      </aside>
    </>
  );
}
