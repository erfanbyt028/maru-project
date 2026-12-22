import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "محصولات روغن صنعتی",
  description: "فهرست روغن صنعتی و گریس صنعتی ماروسپند با جست‌وجو و فیلتر بر اساس کاربرد.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const { products, categories } = getContent();
  const category = categories.some((item) => item.slug === params.category) ? params.category ?? "all" : "all";

  return (
    <>
      <PageHeader
        kicker="فهرست"
        title="محصولات روغن صنعتی"
        description="هر کارت نام، توضیح، قیمت نمونه و افزودن به سبد دارد. گرانروی، استاندارد و بسته‌بندی واقعی تا دریافت داده تأمین‌کننده خالی می‌ماند."
      />
      <Container className="py-12 md:py-16">
        <ProductsExplorer
          products={products}
          categories={categories}
          initialCategory={category}
          initialQuery={params.q ?? ""}
        />
      </Container>
    </>
  );
}
