import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "خدمات",
  description: "تأمین، پخش، مشاوره انتخاب و استعلام قیمت روغن صنعتی و گریس صنعتی در مارو.",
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
        {services.map((service, index) => (
          <article
            id={service.slug}
            key={service.slug}
            className="scroll-mt-28 grid gap-6 border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d] md:grid-cols-[auto_1fr] md:p-8"
          >
            <p className="font-display text-3xl text-bronze">{index + 1}</p>
            <div>
              <h2 className="text-2xl font-semibold text-navy dark:text-ivory">{service.title}</h2>
              <p className="mt-3 max-w-3xl leading-8 text-muted dark:text-stone">{service.summary}</p>
              <ul className="mt-5 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-charcoal dark:text-ivory/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-navy dark:bg-bronze-light" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div className="flex flex-col gap-3 pt-4 sm:flex-row">
          <Link href="/contact?topic=consult" className="inline-flex h-12 items-center justify-center bg-navy px-6 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy">
            درخواست مشاوره
          </Link>
          <Link href="/contact?topic=purchase" className="inline-flex h-12 items-center justify-center border border-navy px-6 text-sm font-medium text-navy dark:border-ivory dark:text-ivory">
            استعلام قیمت
          </Link>
        </div>
      </Container>
    </>
  );
}
