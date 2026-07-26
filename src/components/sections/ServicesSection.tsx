import { SERVICES } from "@/lib/config";

export function ServicesSection() {
  return (
    <section id="services" className="border-y border-ink-line/70 bg-ink-soft/30 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-3xl font-black md:text-4xl">خدماتنا</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-ink-line bg-ink p-6 transition hover:border-accent"
            >
              <h3 className="mb-2 text-lg font-bold text-paper">{service.title}</h3>
              <p className="text-sm text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
