export function HeroSection() {
  return (
    <section id="home" className="film-grid relative overflow-hidden px-5 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-2/10 via-transparent to-transparent" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-widest text-accent">
            إنتاج فيديو · تصميم · ميديا باينج
          </p>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            نحوّل فكرتك لمحتوى{" "}
            <span className="text-gradient-accent">بيتفرّج عليه</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Pixel بتقدملك تجربة إنتاج متكاملة — من التصوير للمونتاج للتصميم
            وحتى إدارة الإعلانات — بشغل سينمائي جريء يوصّل رسالتك صح.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#portfolio"
              className="rounded-full bg-accent px-7 py-3 text-sm font-bold text-ink transition hover:opacity-90"
            >
              شوف أعمالنا
            </a>
            <a
              href="#contact"
              className="rounded-full border border-ink-line px-7 py-3 text-sm font-bold text-paper transition hover:border-accent"
            >
              ابدأ مشروعك
            </a>
          </div>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-2xl border border-ink-line bg-gradient-to-br from-ink-soft via-ink to-ink-line shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/90 text-2xl text-ink">
              ▶
            </span>
          </div>
          <span className="absolute bottom-3 left-3 rounded-full border border-ink-line bg-ink/80 px-3 py-1 text-[11px] font-medium text-muted">
            معاينة فيديو — Placeholder
          </span>
        </div>
      </div>
    </section>
  );
}
