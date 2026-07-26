import type { PortfolioKind } from "@/lib/types";

const ICON: Record<PortfolioKind, string> = {
  video: "▶",
  poster: "▦",
  media: "◈",
};

export function PlaceholderCover({ kind }: { kind: PortfolioKind }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink-soft via-ink to-ink-line">
      <div className="film-grid absolute inset-0 opacity-40" />
      <span className="text-4xl text-muted">{ICON[kind]}</span>
      <span className="absolute bottom-2 left-2 rounded-full border border-ink-line bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-muted">
        Placeholder
      </span>
    </div>
  );
}
