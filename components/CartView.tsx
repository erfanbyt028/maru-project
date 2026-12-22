
"use client";

import Link from "next/link";
import { samplePriceNote } from "@/data/products";
import { useCart } from "@/lib/cart";
import { useCatalog } from "@/lib/catalog";
import { faNum, formatPrice } from "@/lib/format";

export function CartView() {
  const { ready, lines, count, setQuantity, removeItem } = useCart();
  const products = useCatalog();

  if (!ready) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-muted dark:text-stone">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-navy/20 border-t-navy dark:border-ivory/20 dark:border-t-ivory" />
          در حال خواندن سبد خرید...
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl border border-stone/30 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#16181d] sm:px-10">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-navy/5 dark:bg-white/5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-navy/70 dark:text-ivory/70"
          >
            <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
            <circle cx="10" cy="21" r="1" />
            <circle cx="18" cy="21" r="1" />
          </svg>
        </div>

        <h2 className="mt-6 text-2xl font-bold text-navy dark:text-ivory">
          سبد خرید شما خالی است
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-8 text-muted dark:text-stone">
          هنوز محصولی به سبد خرید اضافه نکرده‌اید.
          محصولات موردنظر خود را انتخاب کنید تا اینجا نمایش داده شوند.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex h-12 items-center justify-center gap-2 bg-navy px-8 text-sm font-medium text-ivory transition-colors hover:bg-navy-mid dark:bg-ivory dark:text-navy dark:hover:bg-white"
        >
          مشاهده محصولات
          <span aria-hidden="true">←</span>
        </Link>
      </div>
    );
  }

  const rows = lines.map((line) => {
    const product = products.find((item) => item.slug === line.slug);

    const option = product?.options.find(
      (item) => item.id === line.optionId
    );

    const known = Boolean(product && option);

    const unit = known && option ? option.price : 0;

    return {
      line,
      product,
      option,
      known,
      unit,
      total: unit * line.quantity,
    };
  });

  const payable = rows.reduce(
    (sum, row) => sum + (row.known ? row.total : 0),
    0
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px] xl:gap-8">
      {/* Cart Items */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-navy dark:text-ivory">
              محصولات انتخاب‌شده
            </h2>
            <p className="mt-2 text-sm text-muted dark:text-stone">
              {faNum(count)} کالا در سبد خرید
            </p>
          </div>

          <span className="rounded-full bg-navy/5 px-4 py-2 text-xs font-medium text-navy dark:bg-white/5 dark:text-ivory">
            {faNum(lines.length)} محصول
          </span>
        </div>

        <ul className="space-y-4">
          {rows.map(({ line, product, option, known, unit, total }) => (
            <li
              key={`${line.slug}-${line.optionId}`}
              className="group border border-stone/30 bg-white p-4 transition-colors hover:border-stone/60 dark:border-white/10 dark:bg-[#16181d] dark:hover:border-white/20 sm:p-5"
            >
              {product && known && option ? (
                <div className="flex flex-col gap-5">
                  {/* Product Info */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-base font-bold text-navy transition-colors hover:text-navy-mid dark:text-ivory dark:hover:text-white sm:text-lg"
                      >
                        {product.name}
                      </Link>

                      <p className="mt-2 text-sm text-muted dark:text-stone">
                        {option.label}
                      </p>

                      <p className="mt-2 text-xs text-muted/80 dark:text-stone/80">
                        قیمت هر واحد: {formatPrice(unit)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeItem(line.slug, line.optionId)
                      }
                      aria-label={`حذف ${product.name} از سبد خرید`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center text-danger/70 transition-colors hover:bg-danger/5 hover:text-danger"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v5" />
                        <path d="M14 11v5" />
                      </svg>
                    </button>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone/20 pt-4 dark:border-white/10">
                    <div>
                      <p className="mb-2 text-xs text-muted dark:text-stone">
                        تعداد
                      </p>

                      <div className="flex h-11 items-center border border-stone/40 dark:border-white/15">
                        <button
                          type="button"
                          disabled={line.quantity <= 1}
                          onClick={() =>
                            setQuantity(
                              line.slug,
                              line.optionId,
                              line.quantity - 1
                            )
                          }
                          aria-label={`کاهش تعداد ${product.name}`}
                          className="grid h-11 w-11 place-items-center text-lg transition-colors hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-white/5"
                        >
                          −
                        </button>

                        <span
                          className="w-10 text-center text-sm font-medium"
                          aria-live="polite"
                        >
                          {faNum(line.quantity)}
                        </span>

                        <button
                          type="button"
                          disabled={line.quantity >= 99}
                          onClick={() =>
                            setQuantity(
                              line.slug,
                              line.optionId,
                              line.quantity + 1
                            )
                          }
                          aria-label={`افزایش تعداد ${product.name}`}
                          className="grid h-11 w-11 place-items-center text-lg transition-colors hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-white/5"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-left">
                      <p className="mb-2 text-xs text-muted dark:text-stone">
                        مبلغ این محصول
                      </p>

                      <p className="text-base font-bold text-navy dark:text-ivory sm:text-lg">
                        {formatPrice(total)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-danger">
                      محصول نامعتبر
                    </p>
                    <p className="mt-2 text-xs leading-6 text-muted dark:text-stone">
                      این محصول دیگر در فهرست محصولات موجود نیست.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      removeItem(line.slug, line.optionId)
                    }
                    className="h-10 shrink-0 px-3 text-sm text-danger transition-colors hover:bg-danger/5"
                  >
                    حذف
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Continue Shopping */}
        <Link
          href="/products"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy transition-colors hover:text-navy-mid dark:text-ivory dark:hover:text-white"
        >
          <span aria-hidden="true">←</span>
          ادامه خرید و مشاهده محصولات
        </Link>
      </section>

      {/* Cart Summary */}
      <aside className="border border-stone/30 bg-white p-5 dark:border-white/10 dark:bg-[#16181d] sm:p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold text-navy dark:text-ivory">
          خلاصه سبد خرید
        </h2>

        <div className="mt-5 h-px bg-stone/25 dark:bg-white/10" />

        <dl className="mt-5 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted dark:text-stone">
              تعداد کالا
            </dt>

            <dd className="font-medium text-navy dark:text-ivory">
              {faNum(count)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted dark:text-stone">
              جمع مبلغ محصولات
            </dt>

            <dd className="font-medium text-navy dark:text-ivory">
              {formatPrice(payable)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted dark:text-stone">
              هزینه ارسال
            </dt>

            <dd className="text-xs text-muted dark:text-stone">
              محاسبه پس از ثبت سفارش
            </dd>
          </div>
        </dl>

        <div className="my-5 border-t border-dashed border-stone/40 dark:border-white/15" />

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-navy dark:text-ivory">
            مبلغ کل نمونه
          </span>

          <span className="text-xl font-bold text-navy dark:text-ivory">
            {formatPrice(payable)}
          </span>
        </div>

        <div className="mt-5 bg-navy/5 p-4 dark:bg-white/5">
          <p className="text-xs leading-7 text-muted dark:text-stone">
            {samplePriceNote}
          </p>
        </div>

        <p className="mt-3 text-xs leading-7 text-muted dark:text-stone">
          پرداخت آنلاین در این سبد فعال نیست. این بخش صرفاً برای مشاهده و
          مدیریت محصولات انتخاب‌شده است.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex h-12 w-full items-center justify-center bg-navy text-sm font-medium text-ivory transition-colors hover:bg-navy-mid dark:bg-ivory dark:text-navy dark:hover:bg-white"
        >
          ادامه انتخاب محصولات
        </Link>
      </aside>
    </div>
  );
}
