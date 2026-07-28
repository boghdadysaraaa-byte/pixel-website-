import Link from "next/link";
import { categories } from "@/lib/data";
import { ProductImage } from "@/components/ProductImage";

export function FeaturedCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h2 className="font-heading text-2xl font-black text-ink sm:text-3xl">
          تسوقي حسب القسم
        </h2>
        <p className="mt-2 text-sm text-ink/60">
          اختاري القسم اللي يناسبك وابدئي رحلة التسوق
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${cat.slug}`}
            className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl"
          >
            <ProductImage category={cat.slug} alt={cat.name} variant={1} />
            <div className="absolute inset-0 bg-ink/10 transition group-hover:bg-ink/25" />
            <div className="absolute bottom-0 flex w-full flex-col items-center gap-1 pb-6 text-center">
              <span className="font-heading text-xl font-black text-white drop-shadow">
                {cat.name}
              </span>
              <span className="text-xs text-white/90 drop-shadow">
                {cat.description}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
