
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductPurchase } from "@/components/ProductPurchase";
import { JsonLd } from "@/components/JsonLd";
import { lowestPrice } from "@/data/products";
import { getContent, productCategorySlugs } from "@/lib/content";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getContent().products.find((item) => item.slug === slug);

  if (!product) return { title: "محصول" };

  return {
    title: product.name,
    description: product.summary,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      images: product.images[0]
        ? [{ url: product.images[0].src, alt: product.images[0].alt }]
        : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const { products } = getContent();

  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  const mine = new Set(productCategorySlugs(product));

  const related = [
    ...products.filter(
      (item) =>
        item.slug !== slug &&
        productCategorySlugs(item).some((itemSlug) => mine.has(itemSlug)),
    ),
    ...products.filter(
      (item) =>
        item.slug !== slug &&
        !productCategorySlugs(item).some((itemSlug) => mine.has(itemSlug)),
    ),
  ].slice(0, 3);

  const price = product.options.length ? lowestPrice(product) : undefined;

  return (
    <Container className="py-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.summary,
          category: product.category,
          image: product.images[0]?.src,
          brand: {
            "@type": "Brand",
            name: "مارو",
          },
          offers: price
            ? {
                "@type": "Offer",
                priceCurrency: "IRR",
                price,
                availability: "https://schema.org/PreOrder",
                description: "قیمت نمونه است و قیمت قطعی فروش نیست.",
              }
            : undefined,
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="مسیر صفحه"
        className="mb-8 rounded-2xl border border-stone/30 bg-white/70 px-4 py-3 text-sm dark:border-white/10 dark:bg-white/[0.03]"
      >
        <ol className="flex flex-wrap items-center gap-2 text-muted dark:text-stone">
          <li>
            <Link
              href="/"
              className="transition-colors hover:text-bronze-deep dark:hover:text-bronze-light"
            >
              خانه
            </Link>
          </li>

          <li aria-hidden="true" className="text-bronze">
            /
          </li>

          <li>
            <Link
              href="/products"
              className="transition-colors hover:text-bronze-deep dark:hover:text-bronze-light"
            >
              محصولات
            </Link>
          </li>

          <li aria-hidden="true" className="text-bronze">
            /
          </li>

          <li>
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="transition-colors hover:text-bronze-deep dark:hover:text-bronze-light"
            >
              {product.category}
            </Link>
          </li>

          <li aria-hidden="true" className="text-bronze">
            /
          </li>

          <li className="font-medium text-navy dark:text-ivory">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product main section */}
      <section className="relative overflow-hidden rounded-[2rem] border border-stone/30 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#16181d] md:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-bronze/10 blur-3xl"
        />

        <div className="relative grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Gallery */}
          <div className="min-w-0">
            <ProductGallery product={product} />
          </div>

          {/* Product information */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-bronze/30 bg-bronze/10 px-4 py-1.5 text-xs font-semibold text-bronze-deep dark:text-bronze-light">
                {product.category}
              </span>

              <span className="text-xs text-muted dark:text-stone">
                محصول مارو | ماروسپند صنعت
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-relaxed tracking-tight text-navy dark:text-ivory md:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 h-1 w-20 rounded-full bg-bronze" />

            <p className="mt-6 max-w-2xl text-sm leading-8 text-muted dark:text-stone md:text-base">
              {product.description}
            </p>

            <div className="mt-6 rounded-2xl border border-bronze/20 bg-bronze/[0.06] p-4">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bronze/15 text-bronze-deep dark:text-bronze-light"
                >
                  ✓
                </span>

                <div>
                  <p className="text-sm font-semibold text-navy dark:text-ivory">
                    راهنمای انتخاب محصول
                  </p>
                  <p className="mt-1 text-xs leading-6 text-muted dark:text-stone">
                    برای انتخاب دقیق، مشخصات فنی، شرایط کاری و نوع کاربرد
                    محصول را بررسی کنید و در صورت نیاز با کارشناسان فروش
                    مشورت نمایید.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-7 text-muted dark:text-stone">
              شرایط نگهداری و ایمنی را از برگه اطلاعات ایمنی همان کالا بخوانید.
              این صفحه جایگزین برگه اطلاعات ایمنی محصول نیست.
            </p>

            <div className="mt-7 border-t border-stone/30 pt-6 dark:border-white/10">
              <ProductPurchase product={product} showQuote />
            </div>
          </div>
        </div>
      </section>

      {/* Features and technical specifications */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Uses */}
        <div className="rounded-3xl border border-stone/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#16181d] md:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bronze/10 text-xl text-bronze-deep dark:text-bronze-light">
              ◈
            </div>

            <div>
              <p className="text-xs font-medium text-bronze-deep dark:text-bronze-light">
                PRODUCT APPLICATION
              </p>
              <h2 className="mt-1 text-xl font-bold text-navy dark:text-ivory">
                ویژگی‌ها و کاربرد
              </h2>
            </div>
          </div>

          <ul className="mt-6 space-y-4">
            {product.uses.map((use, index) => (
              <li
                key={use}
                className="flex items-start gap-3 rounded-xl bg-stone/10 p-3 dark:bg-white/[0.03]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-bronze/15 text-xs font-bold text-bronze-deep dark:text-bronze-light">
                  {index + 1}
                </span>

                <span className="text-sm leading-7 text-muted dark:text-stone">
                  {use}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Specifications */}
        <div className="rounded-3xl border border-stone/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#16181d] md:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bronze/10 text-xl text-bronze-deep dark:text-bronze-light">
              ⚙
            </div>

            <div>
              <p className="text-xs font-medium text-bronze-deep dark:text-bronze-light">
                TECHNICAL DATA
              </p>
              <h2 className="mt-1 text-xl font-bold text-navy dark:text-ivory">
                مشخصات فنی
              </h2>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-muted dark:text-stone">
            اطلاعات فنی بر اساس داده‌های معتبر تأمین‌کننده تکمیل می‌شوند.
          </p>

          <dl className="mt-5 overflow-hidden rounded-2xl border border-stone/30 dark:border-white/10">
            {product.specs.map((spec, index) => (
              <div
                key={spec.label}
                className={`flex items-center justify-between gap-4 px-4 py-4 ${
                  index % 2 === 0
                    ? "bg-stone/[0.08] dark:bg-white/[0.03]"
                    : "bg-transparent"
                }`}
              >
                <dt className="text-sm text-muted dark:text-stone">
                  {spec.label}
                </dt>

                <dd className="text-left text-sm font-semibold text-navy dark:text-ivory">
                  <Editable value={spec.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16 md:mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-bronze-deep dark:text-bronze-light">
                YOU MAY ALSO LIKE
              </p>

              <h2 className="mt-2 text-2xl font-bold text-navy dark:text-ivory md:text-3xl">
                محصولات مرتبط
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted dark:text-stone">
                محصولات دیگری که ممکن است برای کاربرد شما مناسب باشند.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-bronze/40 px-5 py-2.5 text-sm font-semibold text-bronze-deep transition-all hover:bg-bronze hover:text-white dark:text-bronze-light dark:hover:text-navy"
            >
              مشاهده همه محصولات
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="mt-16 overflow-hidden rounded-[2rem] bg-navy px-6 py-10 text-white md:px-10 md:py-12 dark:bg-[#101217]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest text-bronze-light">
              MARO INDUSTRIAL
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-relaxed md:text-3xl">
              برای انتخاب محصول مناسب، با ما در ارتباط باشید
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
              کارشناسان ماروسپند صنعت آماده راهنمایی شما در زمینه انتخاب
              روغن صنعتی و گریس متناسب با نیاز مجموعه شما هستند.
            </p>
          </div>

          <Link
            href="/contact?topic=consult"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-bronze px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-bronze-deep"
          >
            درخواست مشاوره
            <span className="mr-2" aria-hidden="true">
              ←
            </span>
          </Link>
        </div>
      </section>
    </Container>
  );
}
