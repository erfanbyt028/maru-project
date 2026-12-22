"use client";

import { useFormStatus } from "react-dom";

export const fieldClass =
  "w-full border border-stone/50 bg-white px-3 py-2 text-sm text-charcoal outline-none focus-visible:border-bronze dark:border-white/15 dark:bg-[#101114] dark:text-ivory";

export function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center bg-navy px-5 text-sm font-medium text-ivory disabled:opacity-60 dark:bg-ivory dark:text-navy"
    >
      {pending ? "در حال ذخیره…" : label}
    </button>
  );
}

export function Notice({ error, saved, deleted }: { error?: string; saved?: boolean; deleted?: boolean }) {
  if (error) {
    return (
      <p role="alert" className="border border-danger/40 bg-white px-4 py-3 text-sm text-danger dark:bg-[#16181d]">
        {error}
      </p>
    );
  }
  if (saved) return <p className="border border-bronze/40 bg-white px-4 py-3 text-sm text-navy dark:bg-[#16181d] dark:text-ivory">ذخیره شد.</p>;
  if (deleted) return <p className="border border-bronze/40 bg-white px-4 py-3 text-sm text-navy dark:bg-[#16181d] dark:text-ivory">حذف شد.</p>;
  return null;
}
