"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** Liquid "lava" hero: blurred colour fields drift on their own and lean
 *  gently towards the pointer. Motion is disabled under prefers-reduced-motion. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero__lava" aria-hidden>
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
        <span className="blob blob--cursor" />
      </div>
      <div className="hero__content">
        <p className="eyebrow reveal">Intimate wellness · Est. 2026</p>
        <h1 className="display-xl reveal" style={{ "--d": "80ms" } as React.CSSProperties}>
          Pleasure,
          <br />
          <em>considered.</em>
        </h1>
        <p className="hero__lede reveal" style={{ "--d": "160ms" } as React.CSSProperties}>
          Sculptural objects for the most personal part of your life. Body-safe, beautifully quiet, and always shipped in plain packaging.
        </p>
        <div className="hero__cta reveal" style={{ "--d": "240ms" } as React.CSSProperties}>
          <Link className="btn btn--primary" href="/shop">
            Explore the collection
          </Link>
          <a className="btn btn--ghost" href="#moods">
            Shop by mood
          </a>
        </div>
      </div>
      <div className="hero__scroll" aria-hidden>
        <span />
      </div>
    </section>
  );
}
