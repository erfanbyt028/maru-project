
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { PageHeader } from "@/components/PageHeader";
import { about } from "@/data/site";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "معرفی ماروسپند صنعت و نام تجاری مارو در تأمین روغن صنعتی و گریس صنعتی.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="MARO INDUSTRIAL"
        title="درباره مارو"
        description={about.lead}
      />

      {/* Mission & Approach */}
      <Container className="grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
        <div>
          <div className="mb-8">
            <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
              OUR MISSION
            </span>

            <h2 className="mt-3 text-3xl font-bold text-navy dark:text-ivory sm:text-4xl">
              مأموریت ما
            </h2>

            <div className="mt-5 h-1 w-16 bg-bronze" />
          </div>

          <p className="text-base leading-9 text-muted dark:text-stone">
            {about.mission}
          </p>

          <div className="mt-6 border-r-2 border-bronze/50 pr-5">
            <p className="text-sm leading-8 text-muted dark:text-stone">
              اطلاعات مربوط به سابقه، مجوزها و محدوده فعالیت بر اساس
              اسناد رسمی مجموعه تکمیل خواهد شد. متن معرفی مجموعه از
              طریق فایل داده سایت قابل ویرایش است.
            </p>
          </div>

          {/* Approach */}
          <div className="mt-14">
            <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
              OUR APPROACH
            </span>

            <h2 className="mt-3 text-2xl font-bold text-navy dark:text-ivory sm:text-3xl">
              رویکرد کاری ما
            </h2>

            <div className="mt-8 space-y-6">
              {about.approach.map((step, index) => (
                <div
                  key={step.title}
                  className="group flex gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-bronze/40 bg-bronze/5 font-display text-lg font-semibold text-bronze transition-colors group-hover:bg-bronze group-hover:text-white dark:bg-white/[0.03]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="flex-1 border-b border-stone/20 pb-6 dark:border-white/10">
                    <h3 className="text-base font-semibold text-navy dark:text-ivory">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-8 text-muted dark:text-stone">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company Facts */}
        <aside className="h-fit border border-stone/30 bg-white p-5 dark:border-white/10 dark:bg-[#16181d] sm:p-8 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                COMPANY PROFILE
              </span>

              <h2 className="mt-3 text-xl font-bold text-navy dark:text-ivory">
                شناسنامه مجموعه
              </h2>
            </div>

            <div className="grid h-12 w-12 place-items-center border border-bronze/30 bg-bronze/5 text-bronze">
              <span className="font-display text-xl font-bold">M</span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-muted dark:text-stone">
            اطلاعات رسمی و مشخصات مجموعه ماروسپند صنعت
          </p>

          <dl className="mt-6 divide-y divide-stone/25 dark:divide-white/10">
            {about.facts.map((fact, index) => (
              <div
                key={fact.label}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <dt className="text-sm text-muted dark:text-stone">
                  {fact.label}
                </dt>

                <dd className="text-sm font-semibold text-navy dark:text-ivory sm:text-left">
                  <Editable value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border border-bronze/20 bg-bronze/5 p-4 dark:bg-bronze/[0.04]">
            <p className="text-xs leading-7 text-muted dark:text-stone">
              اطلاعات این بخش قابلیت ویرایش دارد و می‌توانید
              مشخصات مجموعه را مطابق اسناد رسمی تکمیل کنید.
            </p>
          </div>
        </aside>
      </Container>

      {/* Values */}
      <section className="relative overflow-hidden bg-[#f7f6f2] py-16 dark:bg-[#14161b] lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                OUR VALUES
              </span>

              <h2 className="mt-3 text-3xl font-bold text-navy dark:text-ivory sm:text-4xl">
                ارزش‌های ما
              </h2>

              <div className="mt-5 h-1 w-16 bg-bronze" />
            </div>

            <p className="max-w-md text-sm leading-8 text-muted dark:text-stone">
              اصول و ارزش‌هایی که مسیر فعالیت و تعامل ما با مشتریان
              و همکاران را شکل می‌دهند.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <article
                key={value.title}
                className="group relative overflow-hidden border border-stone/30 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-xl hover:shadow-navy/5 dark:border-white/10 dark:bg-[#1a1c21]"
              >
                <span className="font-display text-4xl font-bold text-bronze/25 transition-colors group-hover:text-bronze/60">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-lg font-bold text-navy dark:text-ivory">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-muted dark:text-stone">
                  {value.text}
                </p>

                <div className="absolute bottom-0 right-0 h-1 w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Gallery */}
      <Container className="py-16 lg:py-24">
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
            BRAND IDENTITY
          </span>

          <h2 className="mt-3 text-3xl font-bold text-navy dark:text-ivory sm:text-4xl">
            هویت بصری مارو
          </h2>

          <div className="mt-5 h-1 w-16 bg-bronze" />

          <p className="mt-5 max-w-2xl text-sm leading-8 text-muted dark:text-stone">
            هویت برند مارو با الهام از کیفیت، اعتماد و رویکرد
            حرفه‌ای در صنعت طراحی شده است.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Logo */}
          <figure className="group overflow-hidden border border-stone/30 bg-white p-3 transition-colors hover:border-bronze/40 dark:border-white/10 dark:bg-[#16181d]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f6f2]">
              <Image
                src="/brand/logo.jpg"
                alt="نشان تجاری ماروسپند صنعت و برند مارو"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <figcaption className="px-3 py-5">
              <h3 className="text-base font-bold text-navy dark:text-ivory">
                نشان تجاری مارو
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted dark:text-stone">
                هویت بصری برند با الهام از ساختار حرف M و مفاهیم
                اعتماد و استحکام.
              </p>
            </figcaption>
          </figure>

          {/* Barrel */}
          <figure className="group overflow-hidden border border-stone/30 bg-white p-3 transition-colors hover:border-bronze/40 dark:border-white/10 dark:bg-[#16181d]">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src="/brand/barrel.jpg"
                alt="نمونه بسته‌بندی بشکه صنعتی با نشان تجاری مارو"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <figcaption className="px-3 py-5">
              <h3 className="text-base font-bold text-navy dark:text-ivory">
                هویت بصری در بسته‌بندی
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted dark:text-stone">
                نمونه‌ای از نمایش برند مارو در فضای صنعتی و
                بسته‌بندی محصولات.
              </p>
            </figcaption>
          </figure>
        </div>
      </Container>

      {/* CTA */}
      <Container className="pb-16 lg:pb-24">
        <div className="relative overflow-hidden bg-navy px-6 py-12 dark:bg-[#1a1c21] sm:px-10 lg:px-14">
          <div className="absolute left-0 top-0 h-full w-1 bg-bronze" />

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                LET'S WORK TOGETHER
              </span>

              <h2 className="mt-4 text-2xl font-bold text-ivory sm:text-3xl">
                آماده همکاری با شما هستیم
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-white/65">
                برای دریافت اطلاعات بیشتر درباره محصولات و خدمات
                مارو، با مجموعه ما در ارتباط باشید.
              </p>
            </div>

            <Link
              href="/contact?topic=consult"
              className="inline-flex h-12 shrink-0 items-center justify-center bg-bronze px-8 text-sm font-semibold text-white transition-colors hover:bg-[#a98248]"
            >
              گفتگو با مارو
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
