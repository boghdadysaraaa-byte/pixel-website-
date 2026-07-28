"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, products as allProducts } from "@/lib/data";
import type { CategorySlug, Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "newest" | "price-asc" | "price-desc" | "best-selling";

const SORT_LABELS: Record<SortOption, string> = {
  newest: "الأحدث",
  "price-asc": "الأقل سعرًا",
  "price-desc": "الأعلى سعرًا",
  "best-selling": "الأكثر مبيعًا",
};

const materials = Array.from(new Set(allProducts.map((p) => p.material)));
const allColors = Array.from(new Set(allProducts.flatMap((p) => p.colors)));
const allSizes = Array.from(new Set(allProducts.flatMap((p) => p.sizes)));
const maxPrice = Math.max(...allProducts.map((p) => p.price));

function sortProducts(products: Product[], sort: SortOption) {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "best-selling":
      return sorted.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    default:
      return sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }
}

export function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as CategorySlug | null;

  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">(
    initialCategory ?? "all",
  );
  const [priceMax, setPriceMax] = useState(maxPrice);
  const [activeColors, setActiveColors] = useState<string[]>([]);
  const [activeSizes, setActiveSizes] = useState<string[]>([]);
  const [activeMaterials, setActiveMaterials] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggle = (list: string[], value: string, setList: (v: string[]) => void) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const filtered = useMemo(() => {
    const byFilters = allProducts.filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (p.price > priceMax) return false;
      if (activeColors.length && !p.colors.some((c) => activeColors.includes(c))) return false;
      if (activeSizes.length && !p.sizes.some((s) => activeSizes.includes(s))) return false;
      if (activeMaterials.length && !activeMaterials.includes(p.material)) return false;
      return true;
    });
    return sortProducts(byFilters, sort);
  }, [activeCategory, priceMax, activeColors, activeSizes, activeMaterials, sort]);

  const resetFilters = () => {
    setActiveCategory("all");
    setPriceMax(maxPrice);
    setActiveColors([]);
    setActiveSizes([]);
    setActiveMaterials([]);
  };

  const filtersPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="font-heading text-sm font-bold text-ink">القسم</h3>
        <div className="mt-3 space-y-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`block text-sm transition ${
              activeCategory === "all" ? "font-bold text-primary-dark" : "text-ink/60 hover:text-ink"
            }`}
          >
            كل الأقسام
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`block text-sm transition ${
                activeCategory === cat.slug ? "font-bold text-primary-dark" : "text-ink/60 hover:text-ink"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-bold text-ink">السعر</h3>
        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <p className="mt-1 text-xs text-ink/60">حتى {priceMax} ج.م</p>
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-bold text-ink">اللون</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => toggle(activeColors, color, setActiveColors)}
              aria-label={color}
              style={{ background: color }}
              className={`h-8 w-8 rounded-full border-2 transition ${
                activeColors.includes(color) ? "border-primary-dark" : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-bold text-ink">المقاس</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggle(activeSizes, size, setActiveSizes)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                activeSizes.includes(size)
                  ? "border-ink bg-ink text-white"
                  : "border-ink/20 text-ink hover:border-ink"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-bold text-ink">الخامة</h3>
        <div className="mt-3 space-y-2">
          {materials.map((material) => (
            <label key={material} className="flex items-center gap-2 text-sm text-ink/70">
              <input
                type="checkbox"
                checked={activeMaterials.includes(material)}
                onChange={() => toggle(activeMaterials, material, setActiveMaterials)}
                className="accent-primary"
              />
              {material}
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="text-xs font-bold text-primary-dark hover:underline"
      >
        إعادة تعيين الفلاتر
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-black text-ink">المتجر</h1>
        <p className="mt-2 text-sm text-ink/60">{filtered.length} منتج</p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{filtersPanel}</aside>

        <div>
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="rounded-full border border-ink/20 px-4 py-2 text-xs font-bold text-ink lg:hidden"
            >
              الفلاتر
            </button>
            <div className="mr-auto flex items-center gap-2">
              <label htmlFor="sort" className="text-xs text-ink/60">
                ترتيب حسب
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-full border border-ink/20 bg-white px-3 py-2 text-xs font-medium text-ink"
              >
                {Object.entries(SORT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-ink/50">
              لا توجد منتجات مطابقة لهذا الفلتر.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-80 max-w-[85vw] overflow-y-auto bg-cream p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-ink">الفلاتر</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="إغلاق"
                className="text-xl text-ink"
              >
                ×
              </button>
            </div>
            {filtersPanel}
          </div>
        </div>
      )}
    </div>
  );
}
