import Link from "next/link";
import { Notice } from "@/components/admin/Fields";
import { getContent } from "@/lib/content";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const params = await searchParams;
  const { products } = getContent();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-navy dark:text-ivory">محصولات</h1>
          <p className="mt-2 text-sm text-muted">افزودن، ویرایش و حذف. هر محصول می‌تواند چند دسته داشته باشد.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex h-11 items-center bg-navy px-5 text-sm text-ivory dark:bg-ivory dark:text-navy">
          محصول جدید
        </Link>
      </div>
      <div className="mt-4">
        <Notice saved={params.saved === "1"} deleted={params.deleted === "1"} />
      </div>
      <ul className="mt-6 divide-y divide-stone/30 border border-stone/35 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#16181d]">
        {products.map((product) => (
          <li key={product.slug} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div>
              <p className="font-medium text-navy dark:text-ivory">{product.name}</p>
              <p className="text-xs text-muted">{product.category}</p>
            </div>
            <Link href={`/admin/products/${product.slug}`} className="text-sm text-bronze-deep dark:text-bronze-light">
              ویرایش
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
