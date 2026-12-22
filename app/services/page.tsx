import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { services } from "@/data/services";
import ServicesSection from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "خدمات",
  description:
    "تأمین، پخش، مشاوره انتخاب و استعلام قیمت روغن صنعتی و گریس صنعتی در مارو.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="همکاری"
        title="خدمات مارو"
        description="چهار خدمت، هم‌راستا با کار شرکت: تأمین روغن صنعتی، هماهنگی ارسال، کمک به انتخاب، و ثبت استعلام قیمت."
      />
      <Container className="space-y-6 py-14">
        <ServicesSection></ServicesSection>
        {services.map((service, index) => (
          <article
            id={service.slug}
            key={service.slug}
            className="group relative scroll-mt-28 grid gap-6 overflow-hidden rounded-3xl border border-stone/30 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-[0_16px_40px_rgba(166,124,82,0.12)] dark:border-white/10 dark:bg-[#16181d] dark:hover:border-bronze/40 md:grid-cols-[auto_1fr] md:p-8"
          >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-bronze/5 blur-3xl transition-all duration-700 group-hover:bg-bronze/10" />

            {/* Number */}
            <div className="relative flex items-start">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-bronze/20 bg-bronze/5 transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-bronze/10">
                <p className="font-display text-3xl font-bold text-bronze">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="relative">
              <h2 className="text-2xl font-semibold text-navy transition-colors duration-300 group-hover:text-bronze dark:text-ivory dark:group-hover:text-bronze-light">
                {service.title}
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-muted dark:text-stone">
                {service.summary}
              </p>

              {/* Points */}
              <ul className="mt-6 space-y-3">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-7 text-charcoal dark:text-ivory/85"
                  >
                    <span
                      className="mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/10 text-xs text-bronze transition-colors duration-300 group-hover:bg-bronze/20"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Accent */}
              <div className="mt-7 h-1 w-12 rounded-full bg-bronze transition-all duration-500 group-hover:w-24" />
            </div>
          </article>
        ))}

        <div className="flex flex-col gap-4 pt-6 sm:flex-row">
          <Link
            href="/contact?topic=consult"
            className="group relative inline-flex h-13 items-center justify-center gap-3 overflow-hidden rounded-xl bg-navy px-8 py-3.5 text-sm font-semibold text-ivory shadow-md shadow-navy/10 transition-all duration-300 hover:-translate-y-1 hover:bg-bronze hover:shadow-lg hover:shadow-bronze/20 dark:bg-ivory dark:text-navy dark:hover:bg-bronze-light"
          >
            <span className="relative z-10">درخواست مشاوره</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>

          <Link
            href="/contact?topic=purchase"
            className="group inline-flex h-13 items-center justify-center gap-3 rounded-xl border border-navy/20 bg-white px-8 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-1 hover:border-bronze hover:bg-bronze/5 hover:text-bronze hover:shadow-lg hover:shadow-bronze/10 dark:border-ivory/20 dark:bg-white/[0.03] dark:text-ivory dark:hover:border-bronze-light dark:hover:text-bronze-light"
          >
            <span>استعلام قیمت</span>
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </div>
      </Container>
    </>
  );
}
