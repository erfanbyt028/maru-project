import { ProductForm } from "@/components/admin/ProductForm";
import { getContent } from "@/lib/content";

export default function NewProductPage() {
  const { categories } = getContent();
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold text-navy dark:text-ivory">محصول جدید</h1>
      <ProductForm categories={categories} />
    </>
  );
}
