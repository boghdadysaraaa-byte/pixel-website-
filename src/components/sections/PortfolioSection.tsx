import Image from "next/image";
import { getPortfolioItems, portfolioCoverUrl } from "@/lib/data";
import { PlaceholderCover } from "@/components/PlaceholderCover";
import { PORTFOLIO_KIND_LABELS } from "@/lib/types";

export async function PortfolioSection() {
  const { items } = await getPortfolioItems();

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">أعمالنا</h2>
          <p className="mt-2 text-muted">لمحة من المشاريع اللي اشتغلنا عليها</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const coverUrl = portfolioCoverUrl(item);
          return (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-ink-line bg-ink-soft/60"
            >
              <div className="relative aspect-[4/3]">
                {coverUrl ? (
                  <Image
                    src={coverUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <PlaceholderCover kind={item.kind} />
                )}
              </div>
              <div className="p-4">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h3 className="font-bold text-paper">{item.title}</h3>
                  <span className="rounded-full border border-ink-line px-2 py-0.5 text-[11px] text-accent">
                    {PORTFOLIO_KIND_LABELS[item.kind]}
                  </span>
                </div>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
