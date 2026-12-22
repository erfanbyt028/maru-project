"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Drum } from "@/components/Drum";
import { ProductModal } from "@/components/ProductModal";
import { lowestPrice, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const prices = product.options.map((item) => item.price);
  const min = prices.length ? lowestPrice(product) : null;
  const ranged = prices.length > 1 && Math.min(...prices) !== Math.max(...prices);
  const defaultOption = product.options[0];

  return (
    <article className="flex h-full flex-col border border-stone/35 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lift motion-reduce:transform-none motion-reduce:transition-none dark:border-white/10 dark:bg-[#16181d] dark:hover:border-bronze/40">
      <Link href={`/products/${product.slug}`} className="bg-[#0c2038] px-4 py-6  dark:bg-[#0b1828]" aria-label={`صفحه ${product.name}`}>
        {product.images[0] ? (
          <div className="relative mx-auto h-56 w-full overflow-hidden">
      <Image
        src={product.images[0].src}
        alt={product.images[0].alt}
        fill
        sizes="(min-width: 1024px) 280px, 100vw"
        className="object-cover"
      />
    </div>
        ) : (
          <Drum tone={product.tone} compact />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-bronze-deep dark:text-bronze-light">{product.category}</p>
        <h3 className="mt-2 text-lg font-semibold text-navy dark:text-ivory">
          <Link href={`/products/${product.slug}`} className="hover:text-navy-mid dark:hover:text-bronze-light">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-7 text-muted dark:text-stone">{product.summary}</p>
        <p className="mt-4 text-base font-semibold text-navy dark:text-ivory">
          {min === null ? (
            <span className="text-sm font-normal text-muted dark:text-stone">قیمت ثبت نشده</span>
          ) : (
            <>
              {ranged ? <span className="ml-1 text-sm font-normal text-muted dark:text-stone">از</span> : null}
              {formatPrice(min)}
              <span className="mr-2 text-xs font-normal text-muted dark:text-stone">نمونه</span>
            </>
          )}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            disabled={!defaultOption}
            onClick={() => {
              if (!defaultOption) return;
              addItem(product.slug, defaultOption.id, 1);
              setNotice(`${defaultOption.label} به سبد خرید اضافه شد.`);
            }}
            className="inline-flex h-11 items-center justify-center bg-navy px-4 text-sm font-medium text-ivory disabled:opacity-50 dark:bg-ivory dark:text-navy"
          >
            افزودن به سبد خرید
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 items-center justify-center border border-navy px-4 text-sm font-medium text-navy dark:border-ivory dark:text-ivory"
          >
            جزئیات
          </button>
        </div>
        <p className="mt-2 min-h-5 text-xs text-navy dark:text-ivory" aria-live="polite">
          {notice ? (
            <>
              {notice}{" "}
              <Link href="/cart" className="underline decoration-bronze underline-offset-4">
                مشاهده سبد
              </Link>
            </>
          ) : null}
        </p>
      </div>
      {open ? <ProductModal product={product} onClose={() => setOpen(false)} /> : null}
    </article>
  );
}
