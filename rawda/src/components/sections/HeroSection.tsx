import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-bl from-secondary/40 via-cream to-primary/20" />
      <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:py-28">
        <div className="order-2 text-center lg:order-1 lg:text-right">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-primary-dark shadow-sm">
            مجموعة جديدة كل موسم
          </span>
          <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
            اكتشفي مجموعتنا من الحجابات
            <br />
            براحة <span className="text-primary-dark">وأناقة</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-ink/60 lg:mr-0">
            حجابات وعبايات وفساتين محتشمة، بخامات مختارة بعناية وتصميم هادئ
            يليق بيكِ في كل مناسبة.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/shop"
              className="rounded-full bg-ink px-8 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              تسوقي الآن
            </Link>
            <Link
              href="/shop?category=abayas"
              className="rounded-full border border-ink/20 bg-white/60 px-8 py-3.5 text-sm font-bold text-ink transition hover:border-primary"
            >
              اكتشفي العبايات
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary/70 to-secondary shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-8xl text-white/80">❋</span>
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-secondary/60 blur-2xl" />
            <div className="absolute -top-8 -left-8 h-40 w-40 rounded-full bg-white/40 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
