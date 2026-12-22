"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductPurchase } from "@/components/ProductPurchase";
import type { Product } from "@/data/products";

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-close]")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const nodes = [...dialog.querySelectorAll<HTMLElement>("a, button, input, select, textarea")].filter(
        (node) => !node.hasAttribute("disabled"),
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/60 sm:items-center sm:p-6" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[100dvh] w-full overflow-y-auto bg-ivory p-5 dark:bg-[#14161b] sm:max-h-[min(92dvh,880px)] sm:max-w-3xl sm:p-8"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-bronze-deep dark:text-bronze-light">{product.category}</p>
            <h2 id={titleId} className="mt-1 text-2xl font-semibold text-navy dark:text-ivory">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            data-close
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center border border-stone/40 text-navy dark:border-white/15 dark:text-ivory"
          >
            <span className="sr-only">بستن جزئیات</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <ProductGallery product={product} compact />
          <div>
            <p className="text-sm leading-7 text-muted dark:text-stone">{product.description}</p>
            <h3 className="mt-5 text-sm font-medium text-navy dark:text-ivory">ویژگی‌ها</h3>
            <ul className="mt-2 space-y-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm leading-7 text-muted dark:text-stone">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <ProductPurchase product={product} />
            <Link
              href={`/products/${product.slug}`}
              className="mt-1 inline-flex text-sm font-medium text-navy underline decoration-bronze underline-offset-4 dark:text-ivory"
            >
              صفحه اختصاصی محصول
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
