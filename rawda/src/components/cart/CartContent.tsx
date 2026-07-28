"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { products } from "@/lib/data";
import { ProductImage } from "@/components/ProductImage";

export function CartContent() {
  const { lines, updateQuantity, removeLine, subtotal } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <p className="text-5xl">🛍️</p>
        <h1 className="mt-6 font-heading text-2xl font-black text-ink">
          سلتك فاضية
        </h1>
        <p className="mt-2 text-sm text-ink/60">
          استكشفي مجموعتنا وأضيفي القطع اللي عجبتك
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-full bg-ink px-8 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          تسوقي الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-heading text-3xl font-black text-ink">السلة</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {lines.map((line, index) => {
            const product = products.find((p) => p.id === line.productId);
            if (!product) return null;
            return (
              <div
                key={`${line.productId}-${line.color}-${line.size}`}
                className="flex gap-4 rounded-2xl bg-white p-4"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                >
                  <ProductImage
                    category={product.category}
                    color={line.color}
                    alt={product.name}
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${product.slug}`}
                        className="font-heading text-sm font-bold text-ink hover:text-primary-dark"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-xs text-ink/50">
                        المقاس: {line.size} · اللون:{" "}
                        <span
                          className="inline-block h-3 w-3 rounded-full align-middle"
                          style={{ background: line.color }}
                        />
                      </p>
                    </div>
                    <button
                      onClick={() => removeLine(index)}
                      aria-label="حذف"
                      className="text-ink/40 transition hover:text-primary-dark"
                    >
                      ×
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-ink/20">
                      <button
                        onClick={() => updateQuantity(index, Math.max(1, line.quantity - 1))}
                        className="flex h-8 w-8 items-center justify-center text-ink"
                        aria-label="تقليل الكمية"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-ink">
                        {line.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(index, line.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center text-ink"
                        aria-label="زيادة الكمية"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-ink">
                      {product.price * line.quantity} ج.م
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-fit rounded-2xl bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-ink">ملخص الطلب</h2>
          <div className="mt-4 flex justify-between text-sm text-ink/60">
            <span>المجموع الفرعي</span>
            <span>{subtotal} ج.م</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-ink/60">
            <span>الشحن</span>
            <span>يُحسب عند الدفع</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-bold text-ink">
            <span>الإجمالي</span>
            <span>{subtotal} ج.م</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-ink px-6 py-3.5 text-center text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            إتمام الطلب
          </Link>
        </div>
      </div>
    </div>
  );
}
