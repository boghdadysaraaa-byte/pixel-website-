"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

export function AddToCartButton({
  product,
  color,
  size,
  quantity = 1,
  compact = false,
}: {
  product: Product;
  color?: string;
  size?: string;
  quantity?: number;
  compact?: boolean;
}) {
  const { addLine } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addLine({
      productId: product.id,
      color: color ?? product.colors[0],
      size: size ?? product.sizes[0],
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        compact
          ? "flex-1 rounded-full bg-ink px-3 py-2 text-xs font-bold text-white transition hover:bg-primary-dark"
          : "w-full rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
      }
    >
      {added ? "تمت الإضافة ✓" : "أضف للسلة"}
    </button>
  );
}
