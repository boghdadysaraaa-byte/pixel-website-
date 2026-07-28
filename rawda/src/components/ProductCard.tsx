import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductImage } from "./ProductImage";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className="group">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-white"
      >
        <div className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0">
          <ProductImage
            category={product.category}
            color={product.colors[0]}
            alt={product.name}
            variant={1}
          />
        </div>
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ProductImage
            category={product.category}
            color={product.colors[1] ?? product.colors[0]}
            alt={product.name}
            variant={2}
          />
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              عرض
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              جديد
            </span>
          )}
        </div>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link href={`/product/${product.slug}`}>
            <h3 className="truncate font-heading text-sm font-bold text-ink hover:text-primary-dark">
              {product.name}
            </h3>
          </Link>
          <div className="mt-1 flex items-center gap-2 text-sm">
            <span className="font-bold text-ink">{product.price} ج.م</span>
            {hasDiscount && (
              <span className="text-xs text-ink/40 line-through">
                {product.compareAtPrice} ج.م
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-2 flex gap-2">
        <AddToCartButton product={product} compact />
        <Link
          href={`/product/${product.slug}`}
          className="flex items-center justify-center rounded-full border border-ink/15 px-3 text-xs font-medium text-ink transition hover:border-primary hover:text-primary-dark"
        >
          معاينة سريعة
        </Link>
      </div>
    </div>
  );
}
