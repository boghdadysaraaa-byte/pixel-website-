"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { products } from "@/lib/data";

const PAYMENT_METHODS = [
  { id: "cod", label: "الدفع عند الاستلام" },
  { id: "bank", label: "تحويل بنكي" },
  { id: "vodafone", label: "فودافون كاش" },
];

export function CheckoutForm() {
  const { lines, subtotal } = useCart();
  const [payment, setPayment] = useState("cod");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <p className="text-5xl">✅</p>
        <h1 className="mt-6 font-heading text-2xl font-black text-ink">
          تم استلام طلبك بنجاح، شكرًا لتسوقك معنا
        </h1>
        <p className="mt-3 text-sm text-ink/60">
          هذه صفحة تصميم مبدئية — التأكيد الفعلي ورقم الطلب والشحن عبر بوسطة
          هيتفعّلوا لما نربط الباك إند.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-heading text-3xl font-black text-ink">إتمام الطلب</h1>
      <p className="mt-2 text-xs text-ink/50">
        هذا نموذج تصميم مبدئي — الحفظ الفعلي والربط مع بوسطة والواتساب هيتضاف
        في مرحلة الباك إند.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]"
      >
        <div className="space-y-6 rounded-2xl bg-white p-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink">بيانات التوصيل</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="الاسم الكامل" placeholder="اسمك بالكامل" />
              <Field label="رقم الموبايل" placeholder="01xxxxxxxxx" type="tel" />
              <Field label="المحافظة" placeholder="مثال: القاهرة" />
              <Field label="المدينة" placeholder="مثال: مدينة نصر" />
              <div className="sm:col-span-2">
                <Field label="العنوان بالتفصيل" placeholder="الشارع، رقم العقار، علامة مميزة" />
              </div>
              <div className="sm:col-span-2">
                <Field label="ملاحظات (اختياري)" placeholder="أي تفاصيل إضافية عن الطلب" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-ink">طريقة الدفع</h2>
            <div className="mt-4 space-y-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                    payment === method.id
                      ? "border-ink bg-cream font-bold text-ink"
                      : "border-ink/15 text-ink/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={payment === method.id}
                    onChange={() => setPayment(method.id)}
                    className="accent-primary"
                  />
                  {method.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="h-fit rounded-2xl bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-ink">ملخص الطلب</h2>
          <div className="mt-4 space-y-2 text-sm text-ink/60">
            {lines.map((line) => {
              const product = products.find((p) => p.id === line.productId);
              if (!product) return null;
              return (
                <div key={`${line.productId}-${line.color}-${line.size}`} className="flex justify-between">
                  <span>
                    {product.name} × {line.quantity}
                  </span>
                  <span>{product.price * line.quantity} ج.م</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-bold text-ink">
            <span>الإجمالي</span>
            <span>{subtotal} ج.م</span>
          </div>
          <button
            type="submit"
            disabled={lines.length === 0}
            className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-40"
          >
            تأكيد الطلب
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-primary focus:outline-none"
      />
    </label>
  );
}
