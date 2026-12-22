import { ArticleForm } from "@/components/admin/ArticleForm";
import { getContent } from "@/lib/content";

export default function NewArticlePage() {
  const { articleCategories } = getContent();
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold text-navy dark:text-ivory">مقاله جدید</h1>
      <ArticleForm categories={articleCategories} />
    </>
  );
}
