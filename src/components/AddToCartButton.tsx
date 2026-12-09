"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/data/products";

export default function AddToCartButton({
  product,
  quantity = 1,
  compact = false,
}: {
  product: Product;
  quantity?: number;
  compact?: boolean;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const addedClass = added
    ? "bg-moss-deep text-cream shadow-none"
    : "btn-copper";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={product.stock === 0}
      className={
        compact
          ? `rounded-lg px-3 py-2 text-sm font-semibold transition ${addedClass}`
          : `w-full rounded-lg px-4 py-3 text-sm font-semibold transition sm:w-auto ${addedClass}`
      }
    >
      {product.stock === 0 ? "Out of stock" : added ? "Added ✓" : "Add to cart"}
    </button>
  );
}
