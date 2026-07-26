"use client";

import { deletePortfolioItemAction } from "@/app/admin/actions";
import { PORTFOLIO_KIND_LABELS, type PortfolioItem } from "@/lib/types";

export function PortfolioItemCard({
  item,
  coverUrl,
}: {
  item: PortfolioItem;
  coverUrl: string | null;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink-line bg-ink-soft/50">
      <div className="relative aspect-video bg-ink-line/40">
        {coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl} alt={item.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted">
            بدون صورة (Placeholder)
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="font-bold text-paper">{item.title}</h3>
          <span className="rounded-full border border-ink-line px-2 py-0.5 text-[11px] text-accent">
            {PORTFOLIO_KIND_LABELS[item.kind]}
          </span>
        </div>
        <p className="mb-3 text-sm text-muted">{item.description}</p>
        <form
          action={deletePortfolioItemAction}
          onSubmit={(e) => {
            if (!confirm(`حذف "${item.title}" من البورتفوليو؟`)) e.preventDefault();
          }}
        >
          <input type="hidden" name="id" value={item.id} />
          <button type="submit" className="text-xs text-muted hover:text-accent-2">
            حذف
          </button>
        </form>
      </div>
    </div>
  );
}
