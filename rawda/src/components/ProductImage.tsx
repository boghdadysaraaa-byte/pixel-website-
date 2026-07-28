import type { CategorySlug } from "@/lib/types";

const ICON: Record<CategorySlug, string> = {
  hijabs: "◡",
  abayas: "⧉",
  dresses: "❋",
};

export function ProductImage({
  category,
  color = "#F2B9C4",
  alt,
  variant = 1,
}: {
  category: CategorySlug;
  color?: string;
  alt: string;
  variant?: 1 | 2;
}) {
  const from = variant === 1 ? color : "#FDF3F0";
  const to = variant === 1 ? "#FDF3F0" : color;

  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(150deg, ${from}, ${to})`,
      }}
    >
      <span
        className="text-6xl opacity-70"
        style={{ color: "#3E4A5C" }}
        aria-hidden
      >
        {ICON[category]}
      </span>
    </div>
  );
}
