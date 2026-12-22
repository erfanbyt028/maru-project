import type { Metadata } from "next";
import { ArticlesExplorer } from "@/components/ArticlesExplorer";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { getContent, publishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "مقالات روغن صنعتی",
  description: "مقاله‌های ماروسپند درباره انتخاب روغن صنعتی، گریس صنعتی، کاربردها و نگهداری تجهیزات.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const { articleCategories } = getContent();
  const articles = publishedArticles();

  return (
    <>
      <PageHeader
        kicker="دانش فنی"
        title="مقالات"
        description="یادداشت‌هایی درباره روغن صنعتی، گریس و نگهداری تجهیزات. برای استعلام محصول، از صفحه تماس استفاده کنید."
      />
      <Container className="py-12 md:py-16">
        <ArticlesExplorer articles={articles} categories={articleCategories} />
      </Container>
    </>
  );
}
