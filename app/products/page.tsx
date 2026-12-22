
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "محصولات روغن صنعتی",
  description:
    "فهرست محصولات روغن صنعتی و گریس صنعتی ماروسپند صنعت با امکان جستجو و فیلتر بر اساس کاربرد.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;

  const { products, categories } = getContent();

  const category = categories.some(
    (item) => item.slug === params.category
  )
    ? params.category ?? "all"
    : "all";

  return (
    <>
      {/* Page Header */}
      <PageHeader
        kicker="MARO PRODUCT CATALOG"
        title="محصولات روغن صنعتی"
        description="مجموعه محصولات مارو در حوزه روغن‌های صنعتی و گریس‌های تخصصی. برای انتخاب روانکار متناسب با نیاز تجهیزات خود، محصولات را بررسی و دسته‌بندی کنید."
      />

      {/* Products Section */}
      <Container className="py-12 md:py-16 lg:py-20">
        {/* Section Intro */}
        <div className="mb-10 flex flex-col gap-6 border-b border-stone/30 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
              PRODUCT COLLECTION
            </span>

            <h2 className="mt-3 text-2xl font-bold text-navy dark:text-ivory sm:text-3xl">
              کاتالوگ محصولات مارو
            </h2>

            <div className="mt-4 h-1 w-16 bg-bronze" />

            <p className="mt-5 max-w-2xl text-sm leading-8 text-muted dark:text-stone">
              محصولات را بر اساس کاربرد موردنظر بررسی کنید.
              اطلاعات قیمت و مشخصات فنی این فهرست نمونه هستند
              و مشخصات قطعی پس از تأیید تأمین‌کننده ارائه خواهند شد.
            </p>
          </div>

          {/* Product Count */}
          <div className="flex shrink-0 items-center gap-3 border border-stone/30 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#16181d]">
            <div className="grid h-11 w-11 place-items-center bg-bronze/10 text-bronze">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3h18v18H3z" />
                <path d="M3 9h18" />
                <path d="M9 3v18" />
              </svg>
            </div>

            <div>
              <p className="text-xs text-muted dark:text-stone">
                تعداد محصولات
              </p>

              <p className="mt-1 text-xl font-bold text-navy dark:text-ivory">
                {products.length.toLocaleString("fa-IR")}
              </p>
            </div>
          </div>
        </div>

        {/* Products Explorer */}
        <div className="border border-stone/20 bg-white p-3 dark:border-white/10 dark:bg-[#14161b] sm:p-5 md:p-6">
          <ProductsExplorer
            products={products}
            categories={categories}
            initialCategory={category}
            initialQuery={params.q ?? ""}
          />
        </div>
      </Container>

      {/* Technical Consultation */}
      <Container className="pb-16 md:pb-24">
        <section className="relative overflow-hidden bg-navy p-6 dark:bg-[#1a1c21] sm:p-10">
          <div className="absolute right-0 top-0 h-full w-1 bg-bronze" />

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                INDUSTRIAL LUBRICANTS
              </span>

              <h2 className="mt-4 text-xl font-bold text-ivory sm:text-2xl">
                برای انتخاب محصول مناسب نیاز به راهنمایی دارید؟
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/65">
                برای دریافت اطلاعات بیشتر درباره روغن‌های صنعتی،
                گریس‌ها و کاربرد محصولات مارو، با کارشناسان
                ماروسپند صنعت در ارتباط باشید.
              </p>
            </div>

            <Link
              href="/contact?topic=consult"
              className="inline-flex h-12 shrink-0 items-center justify-center bg-bronze px-7 text-sm font-semibold text-white transition-colors hover:bg-[#a98248]"
            >
              دریافت مشاوره
              <span className="mr-3" aria-hidden="true">
                ←
              </span>
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
