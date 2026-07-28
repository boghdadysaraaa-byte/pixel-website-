"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

export function ProductOptions({ product }: { product: Product }) {
  const router = useRouter();
  const { addLine } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    addLine({ productId: product.id, color, size, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const buyNow = () => {
    addLine({ productId: product.id, color, size, quantity });
    router.push("/cart");
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-bold text-ink">اللون</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-label={c}
              style={{ background: c }}
              className={`h-9 w-9 rounded-full border-2 transition ${
                color === c ? "border-primary-dark" : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      {product.sizes.length > 1 && (
        <div>
          <h3 className="text-sm font-bold text-ink">المقاس</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  size === s
                    ? "border-ink bg-ink text-white"
                    : "border-ink/20 text-ink hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-bold text-ink">الكمية</h3>
        <div className="mt-3 inline-flex items-center rounded-full border border-ink/20">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-ink"
            aria-label="تقليل الكمية"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-bold text-ink">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-ink"
            aria-label="زيادة الكمية"
          >
            +
          </button>
        </div>
        <span className="mr-3 text-xs text-ink/50">{product.stock} قطعة متاحة</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={addToCart}
          className="flex-1 rounded-full bg-white border-2 border-ink px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-cream"
        >
          {added ? "تمت الإضافة ✓" : "أضف للسلة"}
        </button>
        <button
          onClick={buyNow}
          className="flex-1 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          اشترِ الآن
        </button>
      </div>
    </div>
  );
}
