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
    return <p className="text-sm text-muted dark:text-stone">در حال خواندن سبد خرید…</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="border border-dashed border-stone/60 px-6 py-16 text-center dark:border-white/15">
        <h2 className="text-2xl font-semibold text-navy dark:text-ivory">سبد خرید خالی است</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted dark:text-stone">
          هنوز محصولی انتخاب نکرده‌اید. از فهرست محصولات یک کالا را به سبد اضافه کنید.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-12 items-center justify-center bg-navy px-6 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  const rows = lines.map((line) => {
    const product = products.find((item) => item.slug === line.slug);
    const option = product?.options.find((item) => item.id === line.optionId) ?? product?.options[0];
    const known = Boolean(product && option && product.options.some((item) => item.id === line.optionId));
    const unit = known && option ? option.price : 0;
    return { line, product, option, known, unit, total: unit * line.quantity };
  });
  const payable = rows.reduce((sum, row) => sum + (row.known ? row.total : 0), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <ul className="space-y-4">
        {rows.map(({ line, product, option, known, unit }) => (
          <li key={`${line.slug}-${line.optionId}`} className="border border-stone/35 bg-white p-4 dark:border-white/10 dark:bg-[#16181d] sm:p-5">
            {product && known && option ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Link href={`/products/${product.slug}`} className="text-lg font-semibold text-navy hover:text-navy-mid dark:text-ivory">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted dark:text-stone">
                    {option.label} · واحد {formatPrice(unit)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-11 items-center border border-stone/40 dark:border-white/15">
                    <button
                      type="button"
                      className="grid h-11 w-11 place-items-center text-lg disabled:opacity-40"
                      aria-label={`کاهش تعداد ${product.name}`}
                      disabled={line.quantity <= 1}
                      onClick={() => setQuantity(line.slug, line.optionId, line.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm" aria-live="polite">
                      {faNum(line.quantity)}
                    </span>
                    <button
                      type="button"
                      className="grid h-11 w-11 place-items-center text-lg disabled:opacity-40"
                      aria-label={`افزایش تعداد ${product.name}`}
                      disabled={line.quantity >= 99}
                      onClick={() => setQuantity(line.slug, line.optionId, line.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="min-w-28 text-sm font-semibold text-navy dark:text-ivory">{formatPrice(unit * line.quantity)}</p>
                  <button
                    type="button"
                    onClick={() => removeItem(line.slug, line.optionId)}
                    className="h-11 px-3 text-sm text-danger"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm leading-7 text-muted dark:text-stone">این مورد دیگر در فهرست محصولات نیست.</p>
                <button type="button" onClick={() => removeItem(line.slug, line.optionId)} className="h-11 px-3 text-sm text-danger">
                  حذف
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <aside className="h-fit border border-stone/35 bg-white p-5 dark:border-white/10 dark:bg-[#16181d]">
        <h2 className="text-lg font-semibold text-navy dark:text-ivory">جمع سبد</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted dark:text-stone">تعداد کالا</dt>
            <dd className="font-medium text-navy dark:text-ivory">{faNum(count)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-stone/30 pt-3 dark:border-white/10">
            <dt className="text-muted dark:text-stone">جمع مبلغ نمونه</dt>
            <dd className="text-lg font-semibold text-navy dark:text-ivory">{formatPrice(payable)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-6 text-muted dark:text-stone">{samplePriceNote}</p>
        <p className="mt-2 text-xs leading-6 text-muted dark:text-stone">پرداخت آنلاین در این سبد فعال نیست. از اینجا فقط انتخاب‌ها را می‌بینید و مدیریت می‌کنید.</p>
        <Link
          href="/products"
          className="mt-5 inline-flex h-12 w-full items-center justify-center border border-navy text-sm font-medium text-navy dark:border-ivory dark:text-ivory"
        >
          ادامه انتخاب محصول
        </Link>
      </aside>
    </div>
  );
}
