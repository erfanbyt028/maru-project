
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { getArticle, getContent, relatedArticles } from "@/lib/content";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return { title: "مقاله" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.cover, alt: article.coverAlt }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const { articleCategories } = getContent();

  const category = articleCategories.find(
    (item) => item.slug === article.categorySlug
  );

  const related = relatedArticles(article.slug);

  const paragraphs = article.body
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <>
      <Container className="py-8 md:py-12">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.publishedAt,
            image: article.cover,
            author: {
              "@type": "Organization",
              name: "ماروسپند صنعت",
            },
            publisher: {
              "@type": "Organization",
              name: "مارو",
            },
            inLanguage: "fa",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `/articles/${article.slug}`,
            },
          }}
        />

        {/* Breadcrumb */}
        <nav
          aria-label="مسیر صفحه"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted dark:text-stone sm:text-sm"
        >
          <Link
            href="/"
            className="transition-colors hover:text-bronze"
          >
            خانه
          </Link>

          <span aria-hidden="true" className="text-bronze">
            /
          </span>

          <Link
            href="/articles"
            className="transition-colors hover:text-bronze"
          >
            مقالات
          </Link>

          <span aria-hidden="true" className="text-bronze">
            /
          </span>

          <span className="max-w-[200px] truncate text-navy dark:text-ivory sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Article Header */}
        <article className="mx-auto max-w-4xl">
          <header className="border-b border-stone/30 pb-8 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-3">
              {category && (
                <Link
                  href={`/articles?category=${category.slug}`}
                  className="inline-flex items-center border border-bronze/30 bg-bronze/5 px-4 py-2 text-xs font-semibold text-bronze transition-colors hover:bg-bronze/10"
                >
                  {category.name}
                </Link>
              )}

              <time
                dateTime={article.publishedAt}
                className="text-xs text-muted dark:text-stone"
              >
                {article.publishedAt}
              </time>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-[1.8] text-navy dark:text-ivory sm:text-4xl lg:text-5xl lg:leading-[1.7]">
              {article.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-9 text-muted dark:text-stone sm:text-lg">
              {article.excerpt}
            </p>

            {/* Author */}
            <div className="mt-7 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center border border-bronze/30 bg-bronze/5 font-display text-lg font-bold text-bronze">
                M
              </div>

              <div>
                <p className="text-sm font-semibold text-navy dark:text-ivory">
                  ماروسپند صنعت
                </p>

                <p className="mt-1 text-xs text-muted dark:text-stone">
                  دانش فنی و مقالات تخصصی مارو
                </p>
              </div>
            </div>
          </header>

          {/* Cover Image */}
          <figure className="mt-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-navy">
              <Image
                src={article.cover}
                alt={article.coverAlt}
                fill
                priority
                sizes="(min-width: 1024px) 896px, (min-width: 768px) 90vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <figcaption className="mt-3 text-xs leading-6 text-muted dark:text-stone">
              {article.coverAlt}
            </figcaption>
          </figure>

          {/* Article Content */}
          <div className="mt-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-8 w-1 bg-bronze" />

              <h2 className="text-lg font-bold text-navy dark:text-ivory">
                مطالعه مقاله
              </h2>
            </div>

            <div className="space-y-7 text-base leading-9 text-charcoal dark:text-ivory/90 sm:text-[17px] sm:leading-10">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={`${index}-${paragraph.slice(0, 24)}`}
                  className="text-justify"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mx-auto mt-16 max-w-4xl border-t border-stone/30 pt-10 dark:border-white/10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                  RELATED ARTICLES
                </span>

                <h2 className="mt-3 text-2xl font-bold text-navy dark:text-ivory">
                  مقاله‌های مرتبط
                </h2>

                <div className="mt-4 h-1 w-12 bg-bronze" />
              </div>

              <Link
                href="/articles"
                className="text-sm font-medium text-bronze transition-colors hover:text-navy dark:hover:text-ivory"
              >
                مشاهده همه مقالات ←
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {related.map((item, index) => (
                <Link
                  key={item.slug}
                  href={`/articles/${item.slug}`}
                  className="group flex items-start gap-4 border border-stone/30 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-bronze/40 hover:shadow-lg hover:shadow-navy/5 dark:border-white/10 dark:bg-[#16181d]"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center bg-bronze/5 font-display text-lg font-bold text-bronze transition-colors group-hover:bg-bronze group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold leading-7 text-navy transition-colors group-hover:text-bronze dark:text-ivory">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs text-bronze">
                      مطالعه مقاله
                      <span className="mr-2" aria-hidden="true">
                        ←
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>

      {/* Consultation CTA */}
      <Container className="pb-16 md:pb-24">
        <div className="relative overflow-hidden bg-navy p-6 dark:bg-[#1a1c21] sm:p-10">
          <div className="absolute right-0 top-0 h-full w-1 bg-bronze" />

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                TECHNICAL CONSULTATION
              </span>

              <h2 className="mt-4 text-xl font-bold text-ivory sm:text-2xl">
                برای انتخاب روغن صنعتی مناسب راهنمایی می‌خواهید؟
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/65">
                برای دریافت اطلاعات بیشتر درباره محصولات مارو و
                انتخاب روانکار متناسب با تجهیزات خود با ما در ارتباط باشید.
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
        </div>
      </Container>
    </>
  );
}
