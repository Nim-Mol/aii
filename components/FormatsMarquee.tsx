"use client";

import { useState } from "react";

/** Horizontally scrolling strip of delivery formats.
 *  WCAG 2.2.2: it pauses on hover/focus, has its own pause button, and stops entirely
 *  under prefers-reduced-motion or the "Stop animations" reading option. */
export default function FormatsMarquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`marquee ${paused ? "marquee--paused" : ""}`}>
      <div className="marquee__viewport">
        <ul className="marquee__track" aria-label="Ways we deliver training">
          {items.map((f) => (
            <li key={f}>{f}</li>
          ))}
          {/* duplicate for a seamless loop; hidden from assistive tech */}
          {items.map((f) => (
            <li key={`dup-${f}`} aria-hidden>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <button className="marquee__btn" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> scrolling formats</span>
      </button>
    </div>
  );
}
