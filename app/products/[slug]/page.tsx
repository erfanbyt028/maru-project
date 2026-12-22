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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getContent().products.find((item) => item.slug === slug);
  if (!product) return { title: "محصول" };
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: product.images[0] ? [{ url: product.images[0].src, alt: product.images[0].alt }] : undefined },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { products } = getContent();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const mine = new Set(productCategorySlugs(product));
  const related = [
    ...products.filter((item) => item.slug !== slug && productCategorySlugs(item).some((itemSlug) => mine.has(itemSlug))),
    ...products.filter((item) => item.slug !== slug && !productCategorySlugs(item).some((itemSlug) => mine.has(itemSlug))),
  ].slice(0, 3);
  const price = product.options.length ? lowestPrice(product) : undefined;

  return (
    <Container className="py-10 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.summary,
          category: product.category,
          image: product.images[0]?.src,
          brand: { "@type": "Brand", name: "مارو" },
          offers: price
            ? { "@type": "Offer", priceCurrency: "IRR", price, availability: "https://schema.org/PreOrder", description: "قیمت نمونه است و قیمت قطعی فروش نیست." }
            : undefined,
        }}
      />
      <nav aria-label="مسیر" className="mb-8 text-sm text-muted dark:text-stone">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-navy dark:hover:text-ivory">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li>
            <Link href="/products" className="hover:text-navy dark:hover:text-ivory">
              محصولات
            </Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li>
            <Link href={`/products?category=${product.categorySlug}`} className="hover:text-navy dark:hover:text-ivory">
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li className="text-navy dark:text-ivory">{product.name}</li>
        </ol>
      </nav>

      <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <ProductGallery product={product} />
        <div>
          <p className="text-sm font-medium text-bronze-deep dark:text-bronze-light">{product.category}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy dark:text-ivory">{product.name}</h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted dark:text-stone">{product.description}</p>
          <p className="mt-4 text-sm leading-7 text-muted dark:text-stone">
            شرایط نگهداری و ایمنی را از برگه اطلاعات ایمنی همان کالا بخوانید. این صفحه آن برگه را جایگزین نمی‌کند.
          </p>
          <ProductPurchase product={product} showQuote />
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section className="border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d]">
          <h2 className="text-xl font-semibold text-navy dark:text-ivory">ویژگی‌ها و کاربرد</h2>
          <ul className="mt-4 space-y-3">
            {product.uses.map((use) => (
              <li key={use} className="flex gap-3 text-sm leading-7 text-muted dark:text-stone">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" aria-hidden="true" />
                {use}
              </li>
            ))}
          </ul>
        </section>
        <section className="border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d]">
          <h2 className="text-xl font-semibold text-navy dark:text-ivory">مشخصات فنی</h2>
          <p className="mt-2 text-sm leading-7 text-muted dark:text-stone">خانه‌های خالی را فقط با داده تأمین‌کننده پر کنید.</p>
          <dl className="mt-4 divide-y divide-stone/30 dark:divide-white/10">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-muted dark:text-stone">{spec.label}</dt>
                <dd className="text-sm font-medium text-navy dark:text-ivory">
                  <Editable value={spec.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-navy dark:text-ivory">محصول‌های نزدیک</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
