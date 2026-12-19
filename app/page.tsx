import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { featuredProducts } from "@/lib/products";
import { MOODS } from "@/lib/types";

export const dynamic = "force-dynamic";

const PROMISES = ["Plain, unbranded packaging", "Billed discreetly", "Body-safe materials only", "Free shipping over $75", "100-day comfort guarantee", "Data never sold"];

const MOOD_COLORS: Record<string, [string, string]> = {
  solo: ["#ff8a6b", "#b9a3ff"],
  together: ["#d1335b", "#ff6b4a"],
  curious: ["#7a5cff", "#f4c7c3"],
  slow: ["#ffd2a8", "#6b1238"],
};

export default async function Home() {
  const featured = await featuredProducts();
  return (
    <>
      <Hero />

      <div className="marquee" aria-label="Our promises">
        <div className="marquee__track">
          {[...PROMISES, ...PROMISES].map((p, i) => (
            <span key={i} aria-hidden={i >= PROMISES.length}>
              {p} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section id="moods" className="section">
        <div className="section__head">
          <p className="eyebrow">Start with a feeling</p>
          <h2 className="display-lg">
            What are you <em>in the mood</em> for?
          </h2>
        </div>
        <div className="moods">
          {MOODS.map((m, i) => (
            <Link
              key={m.id}
              href={`/shop?mood=${m.id}`}
              className="mood"
              style={{ "--c1": MOOD_COLORS[m.id][0], "--c2": MOOD_COLORS[m.id][1], "--i": i } as React.CSSProperties}
            >
              <span className="mood__glow" aria-hidden />
              <span className="mood__num">0{i + 1}</span>
              <span className="mood__label">{m.label}</span>
              <span className="mood__blurb">{m.blurb}</span>
              <span className="mood__arrow" aria-hidden>
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head section__head--row">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="display-lg">Objects of affection</h2>
          </div>
          <Link href="/shop" className="link-arrow">
            Shop all →
          </Link>
        </div>
        <div className="grid">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="manifesto">
        <p className="manifesto__text">
          We believe pleasure is <em>wellness</em>, not a punchline. So we design objects you&apos;d leave on the nightstand, write copy without the
          winks, and treat your privacy like it&apos;s <em>ours</em>.
        </p>
      </section>

      <section id="privacy" className="section privacy">
        <div className="section__head">
          <p className="eyebrow">Our privacy promise</p>
          <h2 className="display-lg">Discreet by design.</h2>
        </div>
        <div className="privacy__grid">
          <div className="pcard">
            <span className="pcard__icon" aria-hidden>◐</span>
            <h3>Discreet mode</h3>
            <p className="muted">One tap (or press D) hides product names and imagery and renames your browser tab. Browse anywhere.</p>
          </div>
          <div className="pcard">
            <span className="pcard__icon" aria-hidden>▢</span>
            <h3>Plain packaging</h3>
            <p className="muted">A plain box, no logo, a neutral return address. Nobody knows but you.</p>
          </div>
          <div className="pcard">
            <span className="pcard__icon" aria-hidden>◇</span>
            <h3>Neutral billing</h3>
            <p className="muted">Your statement simply reads &ldquo;NCT Studio&rdquo;.</p>
          </div>
          <div className="pcard">
            <span className="pcard__icon" aria-hidden>○</span>
            <h3>Your data stays yours</h3>
            <p className="muted">No selling, no sharing, no retargeting ads following you around the internet.</p>
          </div>
        </div>
      </section>

      <section className="section newsletter">
        <h2 className="display-md">
          Letters, <em>after dark.</em>
        </h2>
        <p className="muted">A slow monthly note on new pieces and pleasure-positive reading. Sender name: &ldquo;N.&rdquo;</p>
        <form className="newsletter__form" action="#">
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input id="email" type="email" placeholder="you@example.com" required />
          <button className="btn btn--primary" type="submit">
            Subscribe
          </button>
        </form>
      </section>
    </>
  );
}
