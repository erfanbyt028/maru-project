"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { nav } from "@/data/site";
import { useCart } from "@/lib/cart";
import { faNum } from "@/lib/format";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory"
      >
        پرش به محتوا
      </a>
      <header
        className={`sticky top-0 z-40 border-b border-transparent bg-ivory/90 backdrop-blur dark:bg-[#101114]/90 ${
          scrolled ? "border-stone/30 dark:border-white/10" : ""
        }`}
      >
        <div className="h-0.5 bg-bronze" />
        <div className="mx-auto flex h-[4.5rem] max-w-page items-center gap-4 px-5 md:px-8">
          <Link href="/" className="shrink-0" aria-label="مارو، صفحه خانه">
            <span className="sm:hidden">
              <BrandLockup compact />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandLockup />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="اصلی">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-2 text-sm transition ${
                    active
                      ? "text-navy dark:text-ivory"
                      : "text-muted hover:text-navy dark:text-stone dark:hover:text-ivory"
                  }`}
                >
                  <span className={active ? "border-b border-bronze pb-1" : ""}>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mr-auto flex items-center gap-2">
            <Link
              href="/cart"
              className="relative grid h-11 w-11 place-items-center border border-stone/40 text-navy dark:border-white/15 dark:text-ivory"
              aria-label={count > 0 ? `سبد خرید، ${faNum(count)} کالا` : "سبد خرید"}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path strokeLinecap="round" d="M6 7h15l-1.5 9h-12L5 4H3" />
                <path strokeLinecap="round" d="M9 20h.01M18 20h.01" />
              </svg>
              {count > 0 ? (
                <span className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center bg-bronze px-1 text-[11px] font-medium text-ivory">
                  {faNum(count)}
                </span>
              ) : null}
            </Link>
            <ThemeToggle />
            <Link
              href="/contact?topic=consult"
              className="hidden bg-navy px-4 py-3 text-sm font-medium text-ivory transition hover:bg-navy-mid md:inline-flex dark:bg-ivory dark:text-navy dark:hover:bg-white"
            >
              دریافت مشاوره
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center border border-stone/40 text-navy lg:hidden dark:border-white/15 dark:text-ivory"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "بستن فهرست" : "باز کردن فهرست"}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
                {open ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 bg-navy/50 lg:hidden" onClick={() => setOpen(false)}>
          <nav
            id="mobile-nav"
            aria-label="موبایل"
            className="absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col bg-ivory p-6 dark:bg-charcoal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <BrandLockup compact />
              <button
                type="button"
                className="grid h-11 w-11 place-items-center border border-stone/40 dark:border-white/15"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">بستن فهرست</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block border-b border-stone/30 px-1 py-4 text-lg text-navy dark:border-white/10 dark:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/cart"
              className="mt-6 flex h-12 items-center justify-center border border-navy text-sm font-medium text-navy dark:border-ivory dark:text-ivory"
            >
              سبد خرید{count > 0 ? ` (${faNum(count)})` : ""}
            </Link>
            <Link
              href="/contact?topic=consult"
              className="mt-3 bg-navy px-4 py-3 text-center text-sm font-medium text-ivory dark:bg-ivory dark:text-navy"
            >
              دریافت مشاوره
            </Link>
          </nav>
        </div>
      ) : null}

      {pathname !== "/contact" && !open ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone/30 bg-ivory/95 p-3 backdrop-blur md:hidden dark:border-white/10 dark:bg-[#101114]/95">
          <Link
            href="/contact?topic=consult"
            className="flex h-12 items-center justify-center bg-navy text-sm font-medium text-ivory dark:bg-ivory dark:text-navy"
          >
            دریافت مشاوره
          </Link>
        </div>
      ) : null}
    </>
  );
}
