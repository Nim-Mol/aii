"use client";

import { useState } from "react";
import { useCart } from "./Providers";
import type { Product } from "@/lib/types";

export default function ProductActions({ product }: { product: Product }) {
  const { add } = useCart();
  const [pulse, setPulse] = useState(false);
  const out = product.stock <= 0;
  return (
    <div className="pdp__actions">
      <button
        className={`btn btn--primary btn--lg ${pulse ? "btn--pulse" : ""}`}
        data-add={product.slug}
        disabled={out}
        onClick={() => {
          add(product);
          setPulse(true);
          setTimeout(() => setPulse(false), 600);
        }}
      >
        {out ? "Sold out" : "Add to bag"}
      </button>
      <p className="fine">
        {product.stock < 10 && !out ? `Only ${product.stock} left · ` : ""}Free discreet shipping over $75
      </p>
    </div>
  );
}
