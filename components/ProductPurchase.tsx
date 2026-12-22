
"use client";

import { useState } from "react";
import Link from "next/link";
import { samplePriceNote, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { faNum, formatPrice } from "@/lib/format";

export function ProductPurchase({
  product,
  showQuote = false,
}: {
  product: Product;
  showQuote?: boolean;
}) {
  const { addItem } = useCart();
  const [optionId, setOptionId] = useState(product.options[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");

  const selected =
    product.options.find((item) => item.id === optionId) ??
    product.options[0];

  function add() {
    if (!selected) return;

    addItem(product.slug, selected.id, quantity);
    setNotice(`${product.name} به سبد خرید اضافه شد.`);
  }

  return (
    <div className="relative mt-6 overflow-hidden rounded-3xl border border-stone/30 bg-white p-5 shadow-sm transition-all duration-300 hover:border-bronze/40 hover:shadow-[0_12px_35px_rgba(166,124,82,0.08)] dark:border-white/10 dark:bg-[#16181d] sm:p-6">
      {/* Decorative Accent */}
      <div className="absolute right-0 top-0 h-1 w-full bg-gradient-to-l from-bronze via-bronze/50 to-transparent" />

      {/* Price */}
      <div className="rounded-2xl bg-stone/5 p-4 dark:bg-white/[0.03]">
        {selected ? (
          <>
            <span className="mb-2 block text-xs text-muted dark:text-stone">
              قیمت نمونه محصول
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <p className="text-2xl font-bold text-navy dark:text-ivory sm:text-3xl">
                {formatPrice(selected.price)}
              </p>

              <span className="rounded-lg bg-bronze/10 px-2 py-1 text-xs font-medium text-bronze">
                قیمت نمونه
              </span>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted dark:text-stone">
            قیمتی برای این کالا ثبت نشده است.
          </p>
        )}

        <p className="mt-3 text-xs leading-6 text-muted dark:text-stone">
          {samplePriceNote}
        </p>
      </div>

      {/* Packaging Options */}
      {product.options.length > 0 && (
        <fieldset className="mt-6">
          <legend className="text-sm font-bold text-navy dark:text-ivory">
            انتخاب بسته‌بندی
          </legend>

          <div className="mt-3 grid gap-3">
            {product.options.map((option) => {
              const active = option.id === selected?.id;

              return (
                <label
                  key={option.id}
                  className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-all duration-300 hover:border-bronze/50 ${
                    active
                      ? "border-bronze bg-bronze/5 shadow-sm"
                      : "border-stone/30 bg-white dark:border-white/10 dark:bg-white/[0.02]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name={`${product.slug}-option`}
                      value={option.id}
                      checked={active}
                      onChange={() => {
                        setOptionId(option.id);
                        setNotice("");
                      }}
                      className="h-4 w-4 accent-bronze"
                    />

                    <span
                      className={`text-sm transition-colors ${
                        active
                          ? "font-semibold text-bronze"
                          : "text-charcoal dark:text-ivory/80"
                      }`}
                    >
                      {option.label}
                    </span>
                  </span>

                  <span className="text-sm font-bold text-navy dark:text-ivory">
                    {formatPrice(option.price)}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Quantity & Add to Cart */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div
          className="flex h-12 shrink-0 items-center justify-between rounded-xl border border-stone/30 bg-white dark:border-white/10 dark:bg-white/[0.03]"
          role="group"
          aria-label="تعداد"
        >
          <button
            type="button"
            className="grid h-12 w-10 place-items-center text-xl text-navy transition-colors hover:text-bronze disabled:opacity-30 dark:text-ivory"
            aria-label="کاهش تعداد"
            disabled={quantity <= 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          >
            −
          </button>

          <span
            className="w-10 text-center text-sm font-bold text-navy dark:text-ivory"
            aria-live="polite"
          >
            {faNum(quantity)}
          </span>

          <button
            type="button"
            className="grid h-12 w-10 place-items-center text-xl text-navy transition-colors hover:text-bronze disabled:opacity-30 dark:text-ivory"
            aria-label="افزایش تعداد"
            disabled={quantity >= 99}
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={add}
          disabled={!selected}
          className="group inline-flex h-12 flex-1 items-center justify-center gap-3 rounded-xl bg-navy px-5 text-sm font-bold text-ivory shadow-md shadow-navy/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze hover:shadow-lg hover:shadow-bronze/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-ivory dark:text-navy dark:hover:bg-bronze-light"
        >
          <span>افزودن به سبد خرید</span>

          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
        </button>
      </div>

      {/* Cart Notice */}
      <div
        className="mt-4 min-h-6 text-sm text-navy dark:text-ivory"
        aria-live="polite"
      >
        {notice && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-emerald-700 dark:text-emerald-400">
            <span>✓</span>
            <span>{notice}</span>

            <Link
              href="/cart"
              className="mr-auto font-semibold underline decoration-bronze underline-offset-4 transition-colors hover:text-bronze"
            >
              مشاهده سبد
            </Link>
          </div>
        )}
      </div>

      {/* Quote Actions */}
      {showQuote && (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={`/contact?topic=purchase&product=${product.slug}`}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-navy/15 px-5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze hover:bg-bronze/5 hover:text-bronze dark:border-ivory/15 dark:text-ivory dark:hover:border-bronze-light dark:hover:text-bronze-light"
          >
            درخواست قیمت قطعی
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>

          <Link
            href={`/contact?topic=consult&product=${product.slug}`}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-stone/30 bg-stone/5 px-5 text-sm font-semibold text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze/40 hover:bg-bronze/5 hover:text-bronze dark:border-white/10 dark:bg-white/[0.02] dark:text-stone dark:hover:text-bronze-light"
          >
            مشاوره این محصول
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
