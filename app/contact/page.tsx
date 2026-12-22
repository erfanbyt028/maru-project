import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { PageHeader } from "@/components/PageHeader";
import { getContent } from "@/lib/content";
import { site } from "@/data/site";
import { faDigits } from "@/lib/format";
import Link from "next/link";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "فرم مشاوره و استعلام قیمت روغن صنعتی و گریس صنعتی ماروسپند.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; product?: string }>;
}) {
  const params = await searchParams;
  const { products } = getContent();

  return (
    <>
      <PageHeader
        kicker="ارتباط با ماروسپند صنعت"
        title="تماس، مشاوره، استعلام"
        description="برای دریافت مشاوره تخصصی، استعلام قیمت یا انتخاب محصول مناسب، درخواست خود را از طریق فرم زیر برای ما ثبت کنید."
      />

      <Container className="py-10 md:py-14">
        {/* Intro */}
        <div className="mb-10 flex flex-col justify-between gap-5 rounded-3xl border border-bronze/20 bg-bronze/[0.06] p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-bronze-deep dark:text-bronze-light">
              WE ARE HERE TO HELP
            </p>

            <h2 className="mt-3 text-xl font-bold text-navy dark:text-ivory md:text-2xl">
              همراه شما در انتخاب روانکار صنعتی مناسب
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted dark:text-stone">
              اطلاعات خود را وارد کنید تا درخواست شما بررسی شود. اطلاعات تماس
              شرکت از بخش تنظیمات سایت قابل ویرایش است.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-bronze/40 px-6 py-3 text-sm font-semibold text-bronze-deep transition-colors hover:bg-bronze hover:text-white dark:text-bronze-light"
          >
            مشاهده محصولات
            <span className="mr-2" aria-hidden="true">
              ←
            </span>
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Contact information */}
          <aside className="space-y-6">
            <section className="overflow-hidden rounded-3xl border border-stone/30 bg-white shadow-sm dark:border-white/10 dark:bg-[#16181d]">
              <div className="bg-navy px-6 py-6 dark:bg-[#101217]">
                <p className="text-xs font-semibold tracking-widest text-bronze-light">
                  CONTACT INFORMATION
                </p>

                <h2 className="mt-2 text-xl font-bold text-white">
                  راه‌های ارتباطی
                </h2>

                <p className="mt-2 text-sm leading-7 text-white/65">
                  از طریق راه‌های زیر با مجموعه ماروسپند صنعت در ارتباط باشید.
                </p>
              </div>

              <div className="space-y-5 p-5 md:p-6">
                {/* Phone */}
                <div className="flex items-start gap-4 rounded-2xl border border-stone/25 p-4 dark:border-white/10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bronze/10 text-bronze-deep dark:text-bronze-light">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-navy dark:text-ivory">
                      شماره تماس
                    </h3>

                    <div className="mt-2 text-sm leading-7 text-muted dark:text-stone">
                      {site.phones.length > 0 ? (
                        <ul className="space-y-1">
                          {site.phones.map((phone) => (
                            <li key={phone}>
                              <a
                                href={`tel:${phone}`}
                                dir="ltr"
                                className="inline-block transition-colors hover:text-bronze-deep dark:hover:text-bronze-light"
                              >
                                {faDigits(phone)}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <Editable value="" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 rounded-2xl border border-stone/25 p-4 dark:border-white/10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bronze/10 text-bronze-deep dark:text-bronze-light">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-navy dark:text-ivory">
                      ایمیل
                    </h3>

                    <div className="mt-2 break-all text-sm leading-7 text-muted dark:text-stone">
                      {site.email ? (
                        <a
                          href={`mailto:${site.email}`}
                          dir="ltr"
                          className="inline-block transition-colors hover:text-bronze-deep dark:hover:text-bronze-light"
                        >
                          {site.email}
                        </a>
                      ) : (
                        <Editable value={site.email} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </aside>

          {/* Contact form */}
          <section className="relative overflow-hidden rounded-3xl border border-stone/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#16181d] md:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-bronze/10 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bronze/10 text-bronze-deep dark:text-bronze-light">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16v16H4z" />
                    <path d="m8 9 4 3 4-3M8 15h8" />
                  </svg>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest text-bronze-deep dark:text-bronze-light">
                    SEND YOUR REQUEST
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-navy dark:text-ivory">
                    فرم درخواست
                  </h2>
                </div>
              </div>

              <p className="mb-7 mt-4 text-sm leading-7 text-muted dark:text-stone">
                اطلاعات موردنیاز را وارد کنید. فیلدهای الزامی در صورت خالی بودن
                خطا نمایش می‌دهند.
              </p>

              <div className="mt-7">
                <ContactForm
                  products={products}
                  initialTopic={params.topic}
                  initialProduct={params.product}
                />
              </div>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
