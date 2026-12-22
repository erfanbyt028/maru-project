import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { getArticle, getContent, relatedArticles } from "@/lib/content";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "مقاله" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: { type: "article", images: [{ url: article.cover, alt: article.coverAlt }] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const { articleCategories } = getContent();
  const category = articleCategories.find((item) => item.slug === article.categorySlug);
  const related = relatedArticles(article.slug);
  const paragraphs = article.body.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);

  return (
    <Container className="py-10 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          image: article.cover,
          author: { "@type": "Organization", name: "ماروسپند صنعت" },
          publisher: { "@type": "Organization", name: "مارو" },
          inLanguage: "fa",
        }}
      />
      <nav aria-label="مسیر" className="mb-8 text-sm text-muted dark:text-stone">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-navy dark:hover:text-ivory">خانه</Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li>
            <Link href="/articles" className="hover:text-navy dark:hover:text-ivory">مقالات</Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li className="text-navy dark:text-ivory">{article.title}</li>
        </ol>
      </nav>
      <article className="mx-auto max-w-3xl">
        <p className="text-sm text-bronze-deep dark:text-bronze-light">
          {category?.name} · <time dateTime={article.publishedAt}>{article.publishedAt}</time>
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-navy dark:text-ivory">{article.title}</h1>
        <p className="mt-4 text-lg leading-8 text-muted dark:text-stone">{article.excerpt}</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-navy">
          <Image src={article.cover} alt={article.coverAlt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
        <div className="mt-8 space-y-5 text-base leading-8 text-charcoal dark:text-ivory/90">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </article>
      {related.length > 0 ? (
        <section className="mx-auto mt-14 max-w-3xl border-t border-stone/30 pt-8 dark:border-white/10">
          <h2 className="text-2xl font-semibold text-navy dark:text-ivory">مقاله‌های مرتبط</h2>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/articles/${item.slug}`} className="text-navy underline decoration-bronze underline-offset-4 dark:text-ivory">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
