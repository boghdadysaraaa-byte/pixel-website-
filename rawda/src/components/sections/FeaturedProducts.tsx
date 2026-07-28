import Link from "next/link";
import { getFeaturedProducts } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

export function FeaturedProducts() {
  const products = getFeaturedProducts(8);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-ink sm:text-3xl">
            مجموعتنا المميزة
          </h2>
          <p className="mt-2 text-sm text-ink/60">قطع مختارة بعناية لكِ</p>
        </div>
        <Link
          href="/shop"
          className="hidden shrink-0 text-sm font-bold text-primary-dark hover:underline sm:block"
        >
          عرض الكل ←
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 text-center sm:hidden">
        <Link
          href="/shop"
          className="text-sm font-bold text-primary-dark hover:underline"
        >
          عرض الكل ←
        </Link>
      </div>
    </section>
  );
}
