
import type { Metadata } from "next";
import { ArticlesExplorer } from "@/components/ArticlesExplorer";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { getContent, publishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "مقالات روغن صنعتی",
  description:
    "مقاله‌های تخصصی ماروسپند صنعت درباره انتخاب روغن صنعتی، گریس صنعتی، کاربردها و نگهداری تجهیزات.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const { articleCategories } = getContent();
  const articles = publishedArticles();

  return (
    <>
      <PageHeader
        kicker="MARO TECHNICAL JOURNAL"
        title="دانش فنی و مقالات"
        description="مرجع آشنایی با روغن‌های صنعتی، گریس، روانکارها و روش‌های اصولی نگهداری تجهیزات صنعتی. دانش فنی، انتخاب دقیق‌تر و عملکرد بهتر تجهیزات."
      />

      {/* Articles Introduction */}
      <Container className="py-12 md:py-16">
        <div className="mb-10 flex flex-col gap-6 border-b border-stone/30 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
              KNOWLEDGE CENTER
            </span>

            <h2 className="mt-3 text-2xl font-bold text-navy dark:text-ivory sm:text-3xl">
              تازه‌ترین مطالب تخصصی
            </h2>

            <div className="mt-4 h-1 w-16 bg-bronze" />

            <p className="mt-5 max-w-2xl text-sm leading-8 text-muted dark:text-stone">
              در این بخش می‌توانید مطالب آموزشی و فنی مرتبط با
              صنعت روانکارها، کاربرد روغن‌ها و گریس‌های صنعتی،
              انتخاب محصولات و افزایش عمر تجهیزات را مطالعه کنید.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 border border-stone/30 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#16181d]">
            <div className="grid h-10 w-10 place-items-center bg-bronze/10 text-bronze">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                <path d="M8 7h8" />
                <path d="M8 11h8" />
                <path d="M8 15h5" />
              </svg>
            </div>

            <div>
              <p className="text-xs text-muted dark:text-stone">
                تعداد مقالات منتشرشده
              </p>

              <p className="mt-1 text-xl font-bold text-navy dark:text-ivory">
                {articles.length.toLocaleString("fa-IR")}
              </p>
            </div>
          </div>
        </div>

        {/* Articles Explorer */}
        <div className="border border-stone/20 bg-white p-3 dark:border-white/10 dark:bg-[#14161b] sm:p-5 md:p-6">
          <ArticlesExplorer
            articles={articles}
            categories={articleCategories}
          />
        </div>
      </Container>

      {/* Technical Consultation CTA */}
      <Container className="pb-16 md:pb-24">
        <div className="relative overflow-hidden border border-stone/20 bg-[#f7f6f2] p-6 dark:border-white/10 dark:bg-[#16181d] sm:p-10">
          <div className="absolute right-0 top-0 h-full w-1 bg-bronze" />

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-bronze">
                TECHNICAL CONSULTATION
              </span>

              <h2 className="mt-3 text-xl font-bold text-navy dark:text-ivory sm:text-2xl">
                برای انتخاب روانکار مناسب نیاز به راهنمایی دارید؟
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-muted dark:text-stone">
                برای دریافت اطلاعات بیشتر درباره محصولات روغن صنعتی
                و گریس صنعتی و انتخاب مناسب برای تجهیزات خود،
                با ماروسپند صنعت در ارتباط باشید.
              </p>
            </div>

            <a
              href="/contact?topic=consult"
              className="inline-flex h-12 shrink-0 items-center justify-center bg-navy px-7 text-sm font-medium text-ivory transition-colors hover:bg-navy-mid dark:bg-ivory dark:text-navy dark:hover:bg-white"
            >
              دریافت مشاوره
              <span className="mr-3" aria-hidden="true">
                ←
              </span>
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}
