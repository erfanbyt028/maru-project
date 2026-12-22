import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/PageHeader";
import { services } from "@/data/services";
import { advantages, home, trustNotes } from "@/data/site";
import { getContent, publishedArticles } from "@/lib/content";
import heroImage from "../public/brand/heroimg.png";
import HeroImg from "../public/brand/herobg.png";
import HeroMobImg from "../public/brand/heroMobBg.png";

import shell from "../public/brand/shell.jpg";
import atlascopco from "../public/brand/atlascopco.png";
import compair from "../public/brand/compair.png";
import kluber from "../public/brand/kluber.jpg";
import molykute from "../public/brand/molykute.png";
import fuchs from "../public/brand/fuchs.jpg";
import lupcon from "../public/brand/lupcon.png";
import mobil from "../public/brand/mobil.jpg";

const brands = {
  title: "Our Brands",
  items: [
    { id: 1, name: "atlascopco", img: atlascopco },
    { id: 2, name: "shell", img: shell },
    { id: 3, name: "compair", img: compair },
    { id: 4, name: "mobil", img: mobil },
    { id: 5, name: "kluber", img: kluber },
    { id: 6, name: "molykute", img: molykute },
    { id: 7, name: "fuchs", img: fuchs },
    { id: 8, name: "lupcon", img: lupcon },
  ],
};

export default function HomePage() {
  const { products, categories } = getContent();
  const featured = products.filter((item) => item.featured);
  const posts = publishedArticles().slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden text-ivory">
        {/* Responsive Hero Background */}
        <picture className="absolute inset-0 -z-10">
          <source media="(max-width: 767px)" srcSet={HeroMobImg.src} />

          <Image
            src={HeroImg}
            alt="پس‌زمینه معرفی روغن‌های صنعتی مارو"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </picture>

        <div className="hero-grid pointer-events-none absolute inset-0" />

        <Container className="relative grid items-center gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="rise md:col-span-7">
            <p className="text-sm font-medium text-bronze-light">
              {home.kicker}
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.35] tracking-tight md:text-4xl md:leading-[1.25]">
              {home.title}
            </h1>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.35] tracking-tight md:text-4xl md:leading-[1.25]">
              {home.titleMain}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-ivory/80 md:text-lg">
              {home.lead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex h-12 items-center justify-center bg-ivory px-6 text-sm font-medium text-navy hover:bg-white"
              >
                مشاهده محصولات
              </Link>
              <Link
                href="/contact?topic=consult"
                className="inline-flex h-12 items-center justify-center border border-ivory/30 px-6 text-sm font-medium text-ivory hover:border-bronze-light"
              >
                دریافت مشاوره
              </Link>
            </div>
            <ul className="mt-8 flex flex-col gap-2 text-sm text-ivory/75 sm:flex-row sm:gap-6">
              {home.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 bg-bronze-light"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-b border-stone/30 bg-white dark:border-white/10 dark:bg-[#14161b]">
        <Reveal>
          <Container className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <article
                key={item.title}
                className="border border-stone/30 px-5 py-6 dark:border-white/10"
              >
                <p className="font-display text-sm tracking-[0.2em] text-bronze">
                  0{index + 1}
                </p>
                <h2 className="mt-3 text-lg font-semibold text-navy dark:text-ivory">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted dark:text-stone">
                  {item.text}
                </p>
              </article>
            ))}
          </Container>
        </Reveal>
      </section>

      <section className="reveal py-16 md:py-24">
        <Container>
          <SectionHeading
            kicker="محصولات"
            title="گروه‌های اصلی روغن صنعتی"
            description="هر گروه با کاربرد معرفی شده است. با انتخاب دسته، فقط همان محصولات را می‌بینید."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group border border-stone/35 bg-white p-5 transition hover:border-navy hover:bg-navy hover:text-ivory dark:border-white/10 dark:bg-[#16181d]"
              >
                <h3 className="text-lg font-semibold text-navy group-hover:text-ivory dark:text-ivory">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted group-hover:text-ivory/75 dark:text-stone">
                  {category.description}
                </p>
                <span className="mt-5 block text-sm text-bronze-deep group-hover:text-bronze-light dark:text-bronze-light">
                  دیدن این گروه
                </span>
              </Link>
            ))}
          </div>
          <div className="py-16">
            {/* Section Header */}
            <div className="mb-10 flex items-center justify-between">
              <div>
                <span className="mb-3 block text-sm font-medium text-gold">
                  برندهای معتبر
                </span>

                <h2 className="text-3xl font-semibold text-navy dark:text-ivory">
                  برندهای منتخب
                </h2>
              </div>

              <div className="hidden sm:block h-px flex-1 mx-8 bg-gray-200 dark:bg-white/10" />
            </div>

            

            {/* Brands Grid */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {brands.items.map((brand) => (
                <div
                  key={brand.id}
                  className="group relative flex h-36 items-center justify-center
        overflow-hidden rounded-2xl border border-gray-100
        bg-white p-6 shadow-sm
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:border-gold/40
        hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        dark:border-white/10 dark:bg-navy/40
        dark:hover:border-gold/40"
                >
                  {/* Hover Background */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br
          from-gold/0 via-gold/0 to-gold/0
          transition-all duration-500
          group-hover:from-gold/5 group-hover:via-transparent
          group-hover:to-gold/10"
                  />

                  {/* Top Accent */}
                  <div
                    className="absolute top-0 left-1/2 h-1 w-0
          -translate-x-1/2 rounded-full bg-gold
          transition-all duration-500
          group-hover:w-1/2"
                  />

                  {/* Brand Logo */}
                  <Image
                    src={brand.img}
                    alt={`نشان ${brand.name}`}
                    width={140}
                    height={80}
                    className="relative z-10 h-20 w-full object-contain
          transition-all duration-500 ease-out
          group-hover:scale-110"
                  />

                  {/* Brand Name */}
                  <span
                    className="absolute bottom-3 text-xs font-medium
          text-navy/50 opacity-0 translate-y-2
          transition-all duration-300
          group-hover:translate-y-0 group-hover:opacity-100
          dark:text-ivory/50"
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="reveal bg-white py-16 dark:bg-[#14161b] md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="منتخب"
              title="محصولات نمونه"
              description="کارت‌ها قیمت نمونه، توضیح کوتاه و افزودن به سبد دارند. مشخصات فنی تا رسیدن داده واقعی خالی است."
            />
            <Link
              href="/products"
              className="text-sm font-medium text-navy underline decoration-bronze underline-offset-4 dark:text-ivory"
            >
              همه محصولات
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -top-3 -right-3 h-full w-full border border-bronze/50" />
            <div className="relative aspect-[4/5] overflow-hidden bg-navy">
              <Image
                src="/brand/barrel.jpg"
                alt="بشکه سرمه‌ای با نشان مارو در کنار نمای تأسیسات صنعتی"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-center scale-110"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              kicker="اعتماد"
              title="ویژگی‌ها روشن، عددها تا تأیید خالی"
              description="به‌جای آمار تأییدنشده، فقط کاری که سایت انجام می‌دهد نوشته شده است. اگر عدد واقعی دارید، در فایل داده جایگزین کنید."
            />
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {trustNotes.map((item) => (
                <div
                  key={item.label}
                  className="border border-stone/35 bg-white p-4 dark:border-white/10 dark:bg-[#16181d]"
                >
                  <dt className="text-sm text-muted dark:text-stone">
                    {item.label}
                  </dt>
                  <dd className="mt-3 text-lg font-semibold text-navy dark:text-ivory">
                    <Editable value={item.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/about"
              className="mt-8 inline-flex text-sm font-medium text-navy underline decoration-bronze underline-offset-4 dark:text-ivory"
            >
              درباره ماروسپند صنعت
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-stone/30 bg-white py-16 dark:border-white/10 dark:bg-[#14161b] md:py-24">
        <Container>
          <SectionHeading
            kicker="خدمات"
            title="تأمین، پخش و انتخاب"
            description="چهار مسیر اصلی همکاری. جزئیات هر کدام در صفحه خدمات است."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="border border-stone/35 p-6 transition hover:border-bronze dark:border-white/10"
              >
                <h3 className="text-xl font-semibold text-navy dark:text-ivory">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-8 text-muted dark:text-stone">
                  {service.summary}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone/30 py-16 dark:border-white/10 md:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                kicker="دانش فنی"
                title="مقالات روغن و گریس صنعتی"
                description="راهنمای انتخاب، کاربرد و نگهداری. متن‌ها برای خواندن نوشته شده‌اند، نه برای تکرار نام محصول."
              />
              <Link
                href="/articles"
                className="text-sm font-medium text-navy underline decoration-bronze underline-offset-4 dark:text-ivory"
              >
                همه مقالات
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/articles/${post.slug}`}
                  className="border border-stone/35 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-navy motion-reduce:transform-none dark:border-white/10 dark:bg-[#16181d]"
                >
                  <p className="text-xs text-bronze-deep dark:text-bronze-light">
                    {post.publishedAt}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-navy dark:text-ivory">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted dark:text-stone">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-8 bg-navy px-6 py-10 text-ivory md:grid-cols-[1.4fr_auto] md:items-center md:px-12">
            <div>
              <p className="text-sm text-bronze-light">قدم بعدی</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                مشاوره یا استعلام قیمت
              </h2>
              <p className="mt-4 max-w-xl leading-8 text-ivory/75">
                نوع تجهیز و گروه روغن را بنویسید. مبلغ روی کارت‌ها نمونه است و
                قیمت قطعی پس از بررسی درخواست اعلام می‌شود.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link
                href="/contact?topic=consult"
                className="inline-flex h-12 items-center justify-center bg-ivory px-6 text-sm font-medium text-navy"
              >
                دریافت مشاوره
              </Link>
              <Link
                href="/contact?topic=purchase"
                className="inline-flex h-12 items-center justify-center border border-ivory/30 px-6 text-sm font-medium"
              >
                استعلام قیمت
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
