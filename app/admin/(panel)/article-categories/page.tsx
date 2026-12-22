import { CategoryManager } from "@/components/admin/CategoryManager";
import { Notice } from "@/components/admin/Fields";
import { getContent } from "@/lib/content";

export default async function ArticleCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string; error?: string }>;
}) {
  const params = await searchParams;
  const { articleCategories } = getContent();
  return (
    <>
      <h1 className="text-3xl font-semibold text-navy dark:text-ivory">دسته‌بندی مقالات</h1>
      <p className="mt-2 mb-4 text-sm text-muted">این دسته‌ها فیلتر صفحه مقالات را می‌سازند.</p>
      <Notice saved={params.saved === "1"} deleted={params.deleted === "1"} error={params.error} />
      <div className="mt-6">
        <CategoryManager kind="article" items={articleCategories} />
      </div>
    </>
  );
}
