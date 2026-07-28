const POINTS = [
  {
    icon: "✦",
    title: "خامات مختارة بعناية",
    text: "نختار كل خامة بعناية عشان تكون مريحة وتدوم معاكِ لفترة طويلة.",
  },
  {
    icon: "✎",
    title: "تصميم عصري ومحتشم",
    text: "قصّات تجمع بين الأناقة والاحتشام، بتفاصيل هادئة تناسب ذوقك.",
  },
  {
    icon: "⟳",
    title: "توصيل سريع وآمن",
    text: "بنوصلك طلبك بسرعة وبعناية لأي مكان في مصر.",
  },
  {
    icon: "♡",
    title: "دعم واهتمام حقيقي",
    text: "فريقنا موجود دايمًا لمساعدتك في اختيار المقاس والقطعة المناسبة.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-black text-ink sm:text-3xl">
            ليه تختارينا
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink/60">
            روضة مش مجرد متجر ملابس، إحنا بنهتم بكل تفصيلة عشان نوصلك أفضل
            تجربة تسوق محتشمة وعصرية في نفس الوقت.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point) => (
            <div key={point.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream text-2xl text-primary-dark">
                {point.icon}
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
