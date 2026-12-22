"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Article, ArticleCategory } from "@/lib/content";
import { faNum } from "@/lib/format";

function normalize(value: string) {
  return value.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim();
}

export function ArticlesExplorer({ articles, categories }: { articles: Article[]; categories: ArticleCategory[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const needle = normalize(query);
    return articles.filter((article) => {
      if (category !== "all" && article.categorySlug !== category) return false;
      if (!needle) return true;
      const categoryName = categories.find((item) => item.slug === article.categorySlug)?.name ?? "";
      return normalize(`${article.title} ${article.excerpt} ${article.body} ${categoryName}`).includes(needle);
    });
  }, [articles, categories, query, category]);

  return (
    <div>
      <div className="border border-stone/35 bg-white p-4 dark:border-white/10 dark:bg-[#16181d] md:p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-navy dark:text-ivory">جست‌وجو در مقالات</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="مثلاً هیدرولیک، گریس یا نگهداری"
            className="h-12 w-full border border-stone/50 bg-ivory px-4 outline-none placeholder:text-stone focus-visible:border-bronze dark:border-white/15 dark:bg-[#101114]"
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="دسته مقالات">
          <button type="button" onClick={() => setCategory("all")} className={chip(category === "all")} aria-pressed={category === "all"}>
            همه
          </button>
          {categories.map((item) => (
            <button key={item.slug} type="button" onClick={() => setCategory(item.slug)} className={chip(category === item.slug)} aria-pressed={category === item.slug}>
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {faNum(filtered.length)} مقاله
      </p>
      {filtered.length === 0 ? (
        <p className="mt-6 border border-dashed border-stone/50 px-4 py-10 text-center text-sm text-muted">مقاله‌ای با این جست‌وجو پیدا نشد.</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map((article) => {
            const categoryName = categories.find((item) => item.slug === article.categorySlug)?.name;
            return (
              <article key={article.slug} className="flex flex-col border border-stone/35 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-navy motion-reduce:transform-none dark:border-white/10 dark:bg-[#16181d]">
                <Link href={`/articles/${article.slug}`} className="block">
                  <img src={article.cover} alt={article.coverAlt} className="h-48 w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-bronze-deep dark:text-bronze-light">
                    {categoryName} · {article.publishedAt}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-navy dark:text-ivory">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted dark:text-stone">{article.excerpt}</p>
                  <Link href={`/articles/${article.slug}`} className="mt-4 text-sm font-medium text-navy underline decoration-bronze underline-offset-4 dark:text-ivory">
                    خواندن مقاله
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function chip(active: boolean) {
  return active
    ? "h-10 bg-navy px-4 text-sm text-ivory dark:bg-ivory dark:text-navy"
    : "h-10 border border-stone/40 px-4 text-sm text-navy dark:border-white/15 dark:text-ivory";
}
