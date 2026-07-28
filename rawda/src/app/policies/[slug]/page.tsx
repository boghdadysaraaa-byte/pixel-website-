import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const POLICIES: Record<string, { title: string; body: string }> = {
  cancellation: {
    title: "سياسة الإلغاء",
    body: "يمكن إلغاء الطلب قبل شحنه من خلال التواصل معنا على واتساب برقم الطلب. بعد الشحن لا يمكن إلغاء الطلب، ويمكن اتباع سياسة الاسترجاع بدلًا من ذلك.",
  },
  returns: {
    title: "سياسة الاسترجاع والاستبدال",
    body: "يمكن استرجاع أو استبدال القطعة خلال 14 يومًا من الاستلام بشرط أن تكون بحالتها الأصلية مع البطاقة والتغليف. تواصلي معنا لبدء طلب الاسترجاع.",
  },
  privacy: {
    title: "سياسة الخصوصية",
    body: "نحرص على حماية بياناتك الشخصية ولا نشاركها مع أي طرف ثالث إلا بالقدر اللازم لإتمام عملية الشحن والدفع.",
  },
  terms: {
    title: "الشروط والأحكام",
    body: "استخدامك لموقع روضة يعني موافقتك على الشروط والأحكام الخاصة بالطلب والدفع والشحن كما هي موضحة في الموقع.",
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <h1 className="font-heading text-3xl font-black text-ink">{policy.title}</h1>
          <p className="mt-6 text-sm leading-7 text-ink/70">{policy.body}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
