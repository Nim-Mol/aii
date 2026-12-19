import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/products";
import { CATEGORIES, MOODS, type Mood } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Shop — Nocturne" };

type SP = Promise<{ mood?: string; category?: string }>;

export default async function Shop({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const mood = MOODS.find((m) => m.id === sp.mood)?.id as Mood | undefined;
  const category = sp.category && sp.category in CATEGORIES ? sp.category : undefined;
  const products = await listProducts({ mood, category });

  const href = (next: { mood?: string; category?: string }) => {
    const q = new URLSearchParams();
    if (next.mood) q.set("mood", next.mood);
    if (next.category) q.set("category", next.category);
    const s = q.toString();
    return s ? `/shop?${s}` : "/shop";
  };

  const activeMood = MOODS.find((m) => m.id === mood);

  return (
    <div className="shop">
      <div className="shop__head">
        <p className="eyebrow">{products.length} pieces</p>
        <h1 className="display-lg">
          {activeMood ? (
            <>
              For <em>{activeMood.label.toLowerCase()}</em> moments
            </>
          ) : category ? (
            CATEGORIES[category]
          ) : (
            <>
              The whole <em>collection</em>
            </>
          )}
        </h1>
        {activeMood && <p className="muted">{activeMood.blurb}</p>}
      </div>

      <div className="filters" role="group" aria-label="Filter products">
        <div className="filters__row">
          <span className="filters__label">Mood</span>
          <Link className={`chip ${!mood ? "chip--on" : ""}`} href={href({ category })}>
            Any
          </Link>
          {MOODS.map((m) => (
            <Link key={m.id} className={`chip ${mood === m.id ? "chip--on" : ""}`} href={href({ mood: m.id, category })} aria-current={mood === m.id}>
              {m.label}
            </Link>
          ))}
        </div>
        <div className="filters__row">
          <span className="filters__label">Type</span>
          <Link className={`chip ${!category ? "chip--on" : ""}`} href={href({ mood })}>
            All
          </Link>
          {Object.entries(CATEGORIES).map(([id, label]) => (
            <Link key={id} className={`chip ${category === id ? "chip--on" : ""}`} href={href({ mood, category: id })} aria-current={category === id}>
              {label}
            </Link>
          ))}
        </div>
      </div>

      {products.length ? (
        <div className="grid">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="display-sm">Nothing matches that combination — yet.</p>
          <Link href="/shop" className="link-arrow">
            Clear filters →
          </Link>
        </div>
      )}
    </div>
  );
}
