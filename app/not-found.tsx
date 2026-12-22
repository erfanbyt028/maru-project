import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-sm font-medium text-bronze-deep dark:text-bronze-light">۴۰۴</p>
      <h1 className="mt-3 text-4xl font-semibold text-navy dark:text-ivory">این صفحه پیدا نشد</h1>
      <p className="mt-4 max-w-lg leading-8 text-muted dark:text-stone">نشانی را بررسی کنید یا از فهرست محصولات ادامه دهید.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="inline-flex h-12 items-center justify-center bg-navy px-6 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy">
          خانه
        </Link>
        <Link href="/products" className="inline-flex h-12 items-center justify-center border border-navy px-6 text-sm font-medium text-navy dark:border-ivory dark:text-ivory">
          محصولات
        </Link>
      </div>
    </Container>
  );
}
