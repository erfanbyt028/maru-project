"use client";

import { Container } from "@/components/Container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24">
      <h1 className="text-3xl font-semibold text-navy dark:text-ivory">نمایش این صفحه ممکن نشد</h1>
      <p className="mt-4 leading-8 text-muted dark:text-stone">یک بار دیگر تلاش کنید. اگر ماند، صفحه را تازه‌سازی کنید.</p>
      <button type="button" onClick={reset} className="mt-8 h-12 bg-navy px-6 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy">
        تلاش دوباره
      </button>
    </Container>
  );
}
