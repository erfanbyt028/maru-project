import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { PageHeader } from "@/components/PageHeader";
import { getContent } from "@/lib/content";
import { site } from "@/data/site";
import { faDigits } from "@/lib/format";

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
        kicker="ارتباط"
        title="تماس، مشاوره، استعلام"
        description="فرم را پر کنید تا درستی اطلاعات سنجیده شود. ارسال به ایمیل شرکت هنوز وصل نشده و در پیام نتیجه هم همین گفته می‌شود."
      />
      <Container className="grid gap-10 py-14 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="h-fit space-y-6 border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d]">
          <div>
            <h2 className="text-lg font-semibold text-navy dark:text-ivory">اطلاعات تماس</h2>
            <dl className="mt-4 space-y-4 text-sm leading-7">
              <div>
                <dt className="text-muted dark:text-stone">تلفن</dt>
                <dd className="mt-1 text-navy dark:text-ivory">
                  {site.phones.length > 0 ? (
                    <ul className="space-y-1">
                      {site.phones.map((phone) => (
                        <li key={phone}>
                          <a href={`tel:${phone}`} className="hover:text-bronze-deep dark:hover:text-bronze-light">
                            {faDigits(phone)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Editable value="" />
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-muted dark:text-stone">ایمیل</dt>
                <dd className="mt-1 text-navy dark:text-ivory">
                  {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Editable value={site.email} />}
                </dd>
              </div>
              <div>
                <dt className="text-muted dark:text-stone">نشانی</dt>
                <dd className="mt-1">
                  <Editable value={site.address} />
                </dd>
              </div>
              <div>
                <dt className="text-muted dark:text-stone">ساعات کاری</dt>
                <dd className="mt-1">
                  <Editable value={site.hours} />
                </dd>
              </div>
            </dl>
          </div>
          <div className="border border-dashed border-bronze/50 bg-ivory p-5 dark:bg-[#101114]">
            <h2 className="text-sm font-medium text-navy dark:text-ivory">نقشه</h2>
            <p className="mt-2 text-sm leading-7 text-muted dark:text-stone">
              <Editable value={site.mapNote} label="موقعیت روی نقشه هنوز ثبت نشده" />
            </p>
          </div>
          <p className="text-sm leading-7 text-muted dark:text-stone">
            شماره، ایمیل، نشانی و ساعات را در فایل <span className="font-medium text-navy dark:text-ivory">data/site.ts</span> بنویسید تا اینجا و در پابرگ دیده شوند.
          </p>
        </aside>

        <div className="border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d] md:p-8">
          <h2 className="text-2xl font-semibold text-navy dark:text-ivory">فرم درخواست</h2>
          <p className="mt-2 mb-6 text-sm leading-7 text-muted dark:text-stone">فیلدهای الزامی اگر خالی بمانند، همان‌جا خطا نشان داده می‌شود.</p>
          <ContactForm products={products} initialTopic={params.topic} initialProduct={params.product} />
        </div>
      </Container>
    </>
  );
}
