import type { Shape } from "@/lib/types";

/** Abstract, generative product art: each product is a sculptural form rendered
 *  from its two palette colours. Keeps the catalogue tasteful and on-brand
 *  until real photography exists, and blurs out in discreet mode. */
const PATHS: Record<Shape, string> = {
  pebble: "M100 30c42 0 72 34 68 76-4 40-38 66-74 64-38-2-66-30-64-70 2-42 30-70 70-70z",
  wave: "M40 150c-8-30 10-48 30-60s24-40 46-54 50-4 52 18-16 30-30 44-14 40-34 56-56 26-64-4z",
  orb: "M100 28a72 72 0 1 1 0 144a72 72 0 1 1 0-144z",
  arch: "M52 170V96c0-27 21-56 48-56s48 29 48 56v74c0 4-4 6-8 6H60c-4 0-8-2-8-6z",
  drop: "M100 24c22 34 58 62 58 98a58 58 0 0 1-116 0c0-36 36-64 58-98z",
  ribbon: "M34 120c20-50 50-70 76-50s42 30 58-6c6 30-10 66-40 72s-38-26-58-10-30 24-36-6z",
};

export default function ProductArt({
  shape,
  palette,
  id,
  className = "",
}: {
  shape: Shape;
  palette: [string, string];
  id: string;
  className?: string;
}) {
  const [a, b] = palette;
  const g = `g-${id}`;
  const h = `h-${id}`;
  return (
    <svg className={`art ${className}`} viewBox="0 0 200 200" role="img" aria-hidden>
      <defs>
        <radialGradient id={g} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="18%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </radialGradient>
        <radialGradient id={h} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={a} stopOpacity="0.55" />
          <stop offset="100%" stopColor={a} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="104" r="96" fill={`url(#${h})`} className="art__halo" />
      <ellipse cx="100" cy="182" rx="56" ry="6" fill="#000" opacity="0.25" className="art__shadow" />
      <g className="art__form">
        <path d={PATHS[shape]} fill={`url(#${g})`} />
        <path d={PATHS[shape]} fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1" />
      </g>
    </svg>
  );
}
