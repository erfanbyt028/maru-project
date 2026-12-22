"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import type { Category, Product } from "@/data/products";
import { faNum } from "@/lib/format";

function normalize(value: string) {
  return value.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim();
}

export function ProductsExplorer({
  products,
  categories,
  initialCategory,
  initialQuery,
}: {
  products: Product[];
  categories: Category[];
  initialCategory: string;
  initialQuery: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || "all");

  useEffect(() => {
    setQuery(initialQuery);
    setCategory(initialCategory || "all");
  }, [initialQuery, initialCategory]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (category !== "all") params.set("category", category);
      const next = params.toString();
      const current = window.location.search.replace(/^\?/, "");
      if (next !== current) {
        router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query, category, pathname, router]);

  const filtered = useMemo(() => {
    const needle = normalize(query);
    return products.filter((product) => {
      const slugs = product.categorySlugs?.length ? product.categorySlugs : [product.categorySlug];
      const categoryOk = category === "all" || slugs.includes(category);
      if (!categoryOk) return false;
      if (!needle) return true;
      const haystack = normalize(`${product.name} ${product.category} ${product.summary} ${product.uses.join(" ")}`);
      return haystack.includes(needle);
    });
  }, [products, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 border border-stone/35 bg-white p-4 dark:border-white/10 dark:bg-[#16181d] md:p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-navy dark:text-ivory">جست‌وجو</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="نام محصول یا کاربرد"
            className="h-12 w-full border border-stone/50 bg-ivory px-4 text-charcoal outline-none placeholder:text-stone focus-visible:border-bronze dark:border-white/15 dark:bg-[#101114] dark:text-ivory"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="دسته محصول">
          <FilterChip active={category === "all"} onClick={() => setCategory("all")}>
            همه
          </FilterChip>
          {categories.map((item) => (
            <FilterChip key={item.slug} active={category === item.slug} onClick={() => setCategory(item.slug)}>
              {item.name}
            </FilterChip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted dark:text-stone" aria-live="polite">
        {faNum(filtered.length)} مورد
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 border border-dashed border-stone/60 px-6 py-12 text-center dark:border-white/15">
          <p className="text-lg text-navy dark:text-ivory">محصولی با این مشخصات پیدا نشد.</p>
          <button
            type="button"
            className="mt-4 border border-navy px-4 py-2 text-sm text-navy dark:border-ivory dark:text-ivory"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            پاک کردن فیلتر
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-3 py-2 text-sm transition ${
        active
          ? "bg-navy text-ivory dark:bg-ivory dark:text-navy"
          : "border border-stone/40 text-muted hover:border-navy hover:text-navy dark:border-white/15 dark:text-stone dark:hover:border-ivory dark:hover:text-ivory"
      }`}
    >
      {children}
    </button>
  );
}
