import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function OffersPage() {
  const offers = products.filter(
    (p) => p.compareAtPrice && p.compareAtPrice > p.price,
  );

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h1 className="font-heading text-3xl font-black text-ink">العروض</h1>
          <p className="mt-2 text-sm text-ink/60">أفضل الأسعار على قطع مختارة</p>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {offers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
