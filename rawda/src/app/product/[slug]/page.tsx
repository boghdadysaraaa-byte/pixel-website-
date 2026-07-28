import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductOptions } from "@/components/product/ProductOptions";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, getRelatedProducts, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <ProductGallery category={product.category} colors={product.colors} name={product.name} />

            <div>
              <h1 className="font-heading text-3xl font-black text-ink">{product.name}</h1>

              <div className="mt-2 flex items-center gap-2 text-sm text-ink/60">
                <span>{"★".repeat(Math.round(product.rating))}</span>
                <span>{product.rating.toFixed(1)}</span>
                <span>·</span>
                <span>{product.reviewsCount} تقييم</span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="font-heading text-2xl font-black text-ink">
                  {product.price} ج.م
                </span>
                {hasDiscount && (
                  <span className="text-base text-ink/40 line-through">
                    {product.compareAtPrice} ج.م
                  </span>
                )}
                {hasDiscount && (
                  <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white">
                    عرض
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-7 text-ink/70">{product.description}</p>

              <div className="mt-8">
                <ProductOptions product={product} />
              </div>

              <div className="mt-8 space-y-2 border-t border-ink/10 pt-6 text-sm text-ink/60">
                <p>
                  <span className="font-bold text-ink">الخامة: </span>
                  {product.material}
                </p>
                <p>
                  <span className="font-bold text-ink">العناية: </span>
                  {product.care}
                </p>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="font-heading text-2xl font-black text-ink">منتجات ذات صلة</h2>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
