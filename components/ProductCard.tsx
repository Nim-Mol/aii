"use client";

import Link from "next/link";
import ProductArt from "./ProductArt";
import { useCart, useDiscreet } from "./Providers";
import { formatPrice, type Product } from "@/lib/types";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { discreet } = useDiscreet();
  const { add } = useCart();
  const name = discreet ? product.discreet_name : product.name;
  return (
    <article className="card" data-slug={product.slug} data-moods={product.moods.join(" ")} data-category={product.category} style={{ "--i": index, "--c1": product.palette[0], "--c2": product.palette[1] } as React.CSSProperties}>
      <Link href={`/product/${product.slug}`} className="card__link" aria-label={name}>
        <div className="card__stage">
          <ProductArt shape={product.shape} palette={product.palette} id={product.slug} />
          {product.stock < 10 && <span className="tag tag--hot">Only {product.stock} left</span>}
        </div>
        <div className="card__body">
          <h3 className="card__name">{name}</h3>
          <p className="card__tagline discreet-hide">{product.tagline}</p>
        </div>
      </Link>
      <div className="card__foot">
        <span className="price">{formatPrice(product.price_cents)}</span>
        <button className="btn btn--chip" data-add={product.slug} onClick={() => add(product)} aria-label={`Add ${name} to bag`}>
          Add +
        </button>
      </div>
    </article>
  );
}
