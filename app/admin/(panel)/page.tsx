import Link from "next/link";
import { getContent } from "@/lib/content";

export default function AdminHomePage() {
  const content = getContent();
  const cards = [
    { href: "/admin/products", label: "محصولات", value: content.products.length },
    { href: "/admin/categories", label: "دسته محصولات", value: content.categories.length },
    { href: "/admin/articles", label: "مقالات", value: content.articles.length },
    { href: "/admin/article-categories", label: "دسته مقالات", value: content.articleCategories.length },
  ];

  return (
    <>
      <h1 className="text-3xl font-semibold text-navy dark:text-ivory">نمای کلی</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        از اینجا محصولات، دسته‌ها، مقالات و تصویرها را مدیریت کنید. تغییرات بلافاصله در سایت دیده می‌شود.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="border border-stone/35 bg-white p-5 transition hover:-translate-y-0.5 hover:border-navy dark:border-white/10 dark:bg-[#16181d] motion-reduce:transform-none">
            <p className="text-sm text-muted">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold text-navy dark:text-ivory">{card.value.toLocaleString("fa-IR")}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
