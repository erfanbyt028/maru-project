import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { PageHeader } from "@/components/PageHeader";
import { about } from "@/data/site";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "معرفی ماروسپند صنعت و نام تجاری مارو در تأمین روغن صنعتی و گریس صنعتی.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="ماروسپند صنعت" title="درباره مارو" description={about.lead} />

      <Container className="grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <h2 className="text-2xl font-semibold text-navy dark:text-ivory">مأموریت</h2>
          <p className="mt-4 leading-8 text-muted dark:text-stone">{about.mission}</p>
          <p className="mt-4 leading-8 text-muted dark:text-stone">
            سابقه، مجوز و محدوده فعالیت تا وقتی سندش در دسترس نباشد در جدول کنار صفحه خالی می‌ماند. متن معرفی را می‌توانید در فایل داده سایت ویرایش کنید.
          </p>
          <h2 className="mt-12 text-2xl font-semibold text-navy dark:text-ivory">رویکرد کار</h2>
          <ol className="mt-6 space-y-5">
            {about.approach.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-xl text-bronze">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-navy dark:text-ivory">{step.title}</h3>
                  <p className="mt-1 leading-7 text-muted dark:text-stone">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="h-fit border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d]">
          <h2 className="text-lg font-semibold text-navy dark:text-ivory">شناسنامه قابل ویرایش</h2>
          <dl className="mt-5 divide-y divide-stone/30 dark:divide-white/10">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-sm text-muted dark:text-stone">{fact.label}</dt>
                <dd className="text-sm font-medium text-navy dark:text-ivory">
                  <Editable value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>

      <section className="bg-white py-16 dark:bg-[#14161b]">
        <Container>
          <h2 className="text-2xl font-semibold text-navy dark:text-ivory">ارزش‌ها</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <article key={value.title} className="border border-stone/35 p-5 dark:border-white/10">
                <h3 className="text-lg font-semibold text-navy dark:text-ivory">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted dark:text-stone">{value.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Container className="grid gap-6 py-16 md:grid-cols-2">
        <figure className="border border-stone/35 bg-white p-3 dark:border-white/10 dark:bg-[#16181d]">
          <div className="relative aspect-square overflow-hidden bg-ivory">
            <Image src="/brand/logo.jpg" alt="نشان مارو و واژه ماروسپند روی زمینه روشن" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
          </div>
          <figcaption className="px-2 py-3 text-sm leading-7 text-muted dark:text-stone">
            نشان برند: حرف M به شکل دروازه. تصویر از فایل هویت بصری همین پروژه است.
          </figcaption>
        </figure>
        <figure className="border border-stone/35 bg-white p-3 dark:border-white/10 dark:bg-[#16181d]">
          <div className="relative aspect-square overflow-hidden bg-navy">
            <Image
              src="/brand/barrel.jpg"
              alt="نمونه بسته‌بندی بشکه با نشان مارو و فضای پالایشگاهی"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover scale-110"
            />
          </div>
          <figcaption className="px-2 py-3 text-sm leading-7 text-muted dark:text-stone">
            نمونه فضای بصری بسته‌بندی و صنعت. برای عکس واقعی انبار یا محصول، همین فایل را عوض کنید.
          </figcaption>
        </figure>
      </Container>

      <Container className="pb-16">
        <Link href="/contact?topic=consult" className="inline-flex h-12 items-center bg-navy px-6 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy">
          گفتگو با مارو
        </Link>
      </Container>
    </>
  );
}
