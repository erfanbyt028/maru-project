"use client";

import { useState } from "react";
import Link from "next/link";
import { samplePriceNote, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { faNum, formatPrice } from "@/lib/format";

export function ProductPurchase({ product, showQuote = false }: { product: Product; showQuote?: boolean }) {
  const { addItem } = useCart();
  const [optionId, setOptionId] = useState(product.options[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const selected = product.options.find((item) => item.id === optionId) ?? product.options[0];

  function add() {
    if (!selected) return;
    addItem(product.slug, selected.id, quantity);
    setNotice(`${product.name} به سبد خرید اضافه شد.`);
  }

  return (
    <div className="mt-6 border border-stone/35 bg-white p-5 dark:border-white/10 dark:bg-[#16181d]">
      {selected ? (
        <p className="text-2xl font-semibold text-navy dark:text-ivory">
          {formatPrice(selected.price)}
          <span className="mr-2 align-middle text-xs font-normal text-muted dark:text-stone">قیمت نمونه</span>
        </p>
      ) : (
        <p className="text-sm text-muted dark:text-stone">قیمتی برای این کالا ثبت نشده است.</p>
      )}
      <p className="mt-2 text-xs leading-6 text-muted dark:text-stone">{samplePriceNote}</p>

      {product.options.length > 0 ? (
        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-navy dark:text-ivory">گزینه بسته‌بندی</legend>
          <div className="mt-3 grid gap-2">
            {product.options.map((option) => {
              const active = option.id === selected?.id;
              return (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 border px-3 py-3 text-sm ${
                    active
                      ? "border-navy bg-navy/5 dark:border-ivory dark:bg-white/5"
                      : "border-stone/40 dark:border-white/15"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`${product.slug}-option`}
                      value={option.id}
                      checked={active}
                      onChange={() => {
                        setOptionId(option.id);
                        setNotice("");
                      }}
                      className="accent-navy"
                    />
                    {option.label}
                  </span>
                  <span className="font-medium text-navy dark:text-ivory">{formatPrice(option.price)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-12 items-center border border-stone/40 dark:border-white/15" role="group" aria-label="تعداد">
          <button
            type="button"
            className="grid h-12 w-12 place-items-center text-lg text-navy disabled:opacity-40 dark:text-ivory"
            aria-label="کاهش تعداد"
            disabled={quantity <= 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          >
            −
          </button>
          <span className="w-12 text-center text-navy dark:text-ivory" aria-live="polite">
            {faNum(quantity)}
          </span>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center text-lg text-navy disabled:opacity-40 dark:text-ivory"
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
          className="inline-flex h-12 flex-1 items-center justify-center bg-navy px-5 text-sm font-medium text-ivory disabled:opacity-50 dark:bg-ivory dark:text-navy"
        >
          افزودن به سبد خرید
        </button>
      </div>
      <p className="mt-3 min-h-6 text-sm text-navy dark:text-ivory" aria-live="polite">
        {notice ? (
          <>
            {notice}{" "}
            <Link href="/cart" className="underline decoration-bronze underline-offset-4">
              مشاهده سبد
            </Link>
          </>
        ) : null}
      </p>

      {showQuote ? (
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/contact?topic=purchase&product=${product.slug}`}
            className="inline-flex h-12 flex-1 items-center justify-center border border-navy px-5 text-sm font-medium text-navy dark:border-ivory dark:text-ivory"
          >
            درخواست قیمت قطعی
          </Link>
          <Link
            href={`/contact?topic=consult&product=${product.slug}`}
            className="inline-flex h-12 flex-1 items-center justify-center border border-stone/50 px-5 text-sm font-medium text-muted dark:border-white/15 dark:text-stone"
          >
            مشاوره این محصول
          </Link>
        </div>
      ) : null}
    </div>
  );
}
