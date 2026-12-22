import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { getContent } from "@/lib/content";

export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getContent();
  const product = content.products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold text-navy dark:text-ivory">ویرایش محصول</h1>
      <ProductForm product={product} categories={content.categories} />
    </>
  );
}
