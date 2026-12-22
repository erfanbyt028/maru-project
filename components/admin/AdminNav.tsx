"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "نمای کلی" },
  { href: "/admin/products", label: "محصولات" },
  { href: "/admin/categories", label: "دسته محصولات" },
  { href: "/admin/articles", label: "مقالات" },
  { href: "/admin/article-categories", label: "دسته مقالات" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <header className="border-b border-stone/30 bg-navy text-ivory">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
        <div>
          <p className="text-xs text-bronze-light">پنل مدیریت</p>
          <p className="text-lg font-semibold">مارو</p>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm" aria-label="پنل">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`px-3 py-2 ${active ? "bg-ivory text-navy" : "text-ivory/80 hover:text-ivory"}`}>
                {item.label}
              </Link>
            );
          })}
          <Link href="/" className="px-3 py-2 text-ivory/80 hover:text-ivory">
            مشاهده سایت
          </Link>
        </nav>
        <form action={logoutAction}>
          <button type="submit" className="h-10 border border-ivory/30 px-4 text-sm">
            خروج
          </button>
        </form>
      </div>
    </header>
  );
}
