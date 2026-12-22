import { CategoryManager } from "@/components/admin/CategoryManager";
import { Notice } from "@/components/admin/Fields";
import { getContent } from "@/lib/content";

export default async function ProductCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string; error?: string }>;
}) {
  const params = await searchParams;
  const { categories } = getContent();
  return (
    <>
      <h1 className="text-3xl font-semibold text-navy dark:text-ivory">دسته‌بندی محصولات</h1>
      <p className="mt-2 mb-4 max-w-2xl text-sm leading-7 text-muted">هر محصول در فرم خودش به یک یا چند دسته وصل می‌شود.</p>
      <Notice saved={params.saved === "1"} deleted={params.deleted === "1"} error={params.error} />
      <div className="mt-6">
        <CategoryManager kind="product" items={categories} />
      </div>
    </>
  );
}
