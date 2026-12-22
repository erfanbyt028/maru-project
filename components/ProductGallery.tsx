"use client";

import Image from "next/image";
import { useState } from "react";
import { Drum } from "@/components/Drum";
import type { Product } from "@/data/products";
import { faNum } from "@/lib/format";

type Slide =
  | { key: string; kind: "photo"; src: string; alt: string }
  | { key: string; kind: "mark" };

export function ProductGallery({ product, compact = false }: { product: Product; compact?: boolean }) {
  const slides: Slide[] = [
    ...product.images.map((image) => ({ key: image.src, kind: "photo" as const, src: image.src, alt: image.alt })),
    { key: "mark", kind: "mark" },
  ];
  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];

  return (
    <div>
      <div className="bg-navy px-6 py-8 dark:bg-[#0b1828]">
        {current.kind === "photo" ? (
          <div className={`relative mx-auto ${compact ? "h-52" : "aspect-[4/5] max-h-[420px]"}`}>
            <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-contain" />
          </div>
        ) : (
          <div>
            <Drum tone={product.tone} compact={compact} />
            {product.images.length === 0 ? (
              <p className="mt-3 text-center text-xs leading-6 text-ivory/70">تصویر اختصاصی این کالا هنوز ثبت نشده است.</p>
            ) : (
              <p className="mt-3 text-center text-xs leading-6 text-ivory/70">نمای نشان روی بشکه</p>
            )}
          </div>
        )}
      </div>
      {slides.length > 1 ? (
        <div className="mt-3 flex gap-2" role="group" aria-label="گالری محصول">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.key}
              type="button"
              aria-pressed={slideIndex === index}
              aria-label={slide.kind === "photo" ? `تصویر ${faNum(slideIndex + 1)}` : "نمای نشان"}
              onClick={() => setIndex(slideIndex)}
              className={`grid h-14 w-14 place-items-center border text-xs ${
                slideIndex === index
                  ? "border-navy bg-navy text-ivory dark:border-ivory dark:bg-ivory dark:text-navy"
                  : "border-stone/40 text-muted dark:border-white/15 dark:text-stone"
              }`}
            >
              {slide.kind === "photo" ? faNum(slideIndex + 1) : "نشان"}
            </button>
          ))}
        </div>
      ) : null}
      {product.images.length > 0 ? (
        <p className="mt-2 text-xs leading-6 text-muted dark:text-stone">تصویر بشکه نمونه است و عکس اختصاصی این کالا نیست.</p>
      ) : null}
    </div>
  );
}
