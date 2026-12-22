import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { getContent } from "@/lib/content";

export default async function EditArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getContent();
  const article = content.articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold text-navy dark:text-ivory">ویرایش مقاله</h1>
      <ArticleForm article={article} categories={content.articleCategories} />
    </>
  );
}
