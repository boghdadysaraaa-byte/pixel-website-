"use client";

import { useState } from "react";
import { ProductImage } from "@/components/ProductImage";
import type { CategorySlug } from "@/lib/types";

export function ProductGallery({
  category,
  colors,
  name,
}: {
  category: CategorySlug;
  colors: string[];
  name: string;
}) {
  const variants: { color: string; variant: 1 | 2 }[] = colors.flatMap((color) => [
    { color, variant: 1 },
    { color, variant: 2 },
  ]);
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <div className="flex gap-3 overflow-x-auto sm:flex-col">
        {variants.map((v, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
              active === i ? "border-primary-dark" : "border-transparent"
            }`}
          >
            <ProductImage category={category} color={v.color} variant={v.variant} alt={`${name} ${i + 1}`} />
          </button>
        ))}
      </div>
      <div className="aspect-[3/4] flex-1 overflow-hidden rounded-3xl bg-white">
        <ProductImage
          category={category}
          color={variants[active]?.color ?? colors[0]}
          variant={variants[active]?.variant ?? 1}
          alt={name}
        />
      </div>
    </div>
  );
}
