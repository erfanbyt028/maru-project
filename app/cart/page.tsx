import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "مرور و مدیریت محصولات انتخاب‌شده. پرداخت آنلاین در این بخش فعال نیست.",
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        kicker="انتخاب‌ها"
        title="سبد خرید"
        description="تعداد را عوض کنید یا کالا را حذف کنید. این صفحه به درگاه پرداخت وصل نیست و قیمت‌ها نمونه و قابل ویرایش‌اند."
      />
      <Container className="py-12 md:py-16">
        <CartView />
      </Container>
    </>
  );
}
