import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import ProductActions from "@/components/ProductActions";
import { getProduct, listProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, MOODS, formatPrice } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const related = (await listProducts({ mood: p.moods[0] })).filter((r) => r.slug !== p.slug).slice(0, 3);

  return (
    <div className="pdp" style={{ "--c1": p.palette[0], "--c2": p.palette[1] } as React.CSSProperties}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link> / <Link href={`/shop?category=${p.category}`}>{CATEGORIES[p.category] ?? p.category}</Link>
      </nav>

      <div className="pdp__main">
        <div className="pdp__stage">
          <div className="pdp__aura" aria-hidden />
          <ProductArt shape={p.shape} palette={p.palette} id={`pdp-${p.slug}`} className="art--lg" />
        </div>

        <div className="pdp__info">
          <div className="pdp__moods">
            {p.moods.map((m) => (
              <Link key={m} href={`/shop?mood=${m}`} className="chip chip--sm">
                {MOODS.find((x) => x.id === m)?.label}
              </Link>
            ))}
          </div>
          <h1 className="display-lg">
            <span className="discreet-swap" data-alt={p.discreet_name}>
              {p.name}
            </span>
          </h1>
          <p className="pdp__tagline">{p.tagline}</p>
          <div className="pdp__meta">
            <span className="price price--lg">{formatPrice(p.price_cents)}</span>
            <span className="rating" aria-label={`Rated ${p.rating} out of 5`}>
              ★ {p.rating.toFixed(1)}
            </span>
          </div>
          <ProductActions product={p} />
          <p className="pdp__desc">{p.description}</p>
          <ul className="features">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <dl className="specs">
            <div>
              <dt>Materials</dt>
              <dd>{p.materials}</dd>
            </div>
            <div>
              <dt>Ships</dt>
              <dd>Plain box, 1–3 days</dd>
            </div>
            <div>
              <dt>Returns</dt>
              <dd>100-day comfort guarantee</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2 className="display-md">You might also like</h2>
          <div className="grid grid--3">
            {related.map((r, i) => (
              <ProductCard key={r.slug} product={r} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
