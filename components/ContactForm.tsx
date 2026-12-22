"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { Product } from "@/data/products";
import {
  contactMethods,
  resolveTopic,
  topics,
  validateContact,
  type ContactErrors,
  type ContactMethod,
  type Topic,
} from "@/lib/contact";

const fieldClass =
  "h-12 w-full border border-stone/50 bg-white px-4 text-charcoal outline-none placeholder:text-stone focus-visible:border-bronze dark:border-white/15 dark:bg-[#101114] dark:text-ivory";

export function ContactForm({
  products,
  initialTopic,
  initialProduct,
}: {
  products: Pick<Product, "slug" | "name">[];
  initialTopic?: string;
  initialProduct?: string;
}) {
  const [topic, setTopic] = useState<Topic>(resolveTopic(initialTopic));
  const [contactMethod, setContactMethod] = useState<ContactMethod>("phone");
  const [product, setProduct] = useState(
    products.some((item) => item.slug === initialProduct) ? initialProduct ?? "" : "",
  );
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSuccess("");

    const form = new FormData(event.currentTarget);
    const input = {
      name: String(form.get("name") ?? ""),
      company: String(form.get("company") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      topic,
      subject: String(form.get("subject") ?? ""),
      contactMethod,
      product,
      message: String(form.get("message") ?? ""),
      website: String(form.get("website") ?? ""),
    };

    const nextErrors = validateContact(
      input,
      products.map((item) => item.slug),
    );
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = ["name", "phone", "email", "company", "topic", "subject", "contactMethod", "product", "message"].find(
        (key) => nextErrors[key as keyof ContactErrors],
      );
      if (first) {
        document.getElementById(first)?.focus();
      }
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; errors?: ContactErrors };
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(data.message || "ارسال انجام نشد. دوباره تلاش کنید.");
        return;
      }
      setSuccess(data.message || "درخواست بررسی شد.");
      event.currentTarget.reset();
      setProduct("");
      setTopic("consult");
      setContactMethod("phone");
    } catch {
      setFormError("ارتباط با سرور برقرار نشد. اتصال را بررسی کنید و دوباره تلاش کنید.");
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className="border border-bronze/40 bg-bronze/10 p-6" role="status">
        <h2 className="text-xl font-semibold text-navy dark:text-ivory">اطلاعات فرم پذیرفته شد</h2>
        <p className="mt-3 leading-8 text-muted dark:text-stone">{success}</p>
        <button
          type="button"
          className="mt-6 bg-navy px-4 py-3 text-sm font-medium text-ivory dark:bg-ivory dark:text-navy"
          onClick={() => setSuccess("")}
        >
          ثبت درخواست دیگر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">وب‌سایت</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="نام و نام خانوادگی" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" required className={fieldClass} aria-invalid={Boolean(errors.name)} />
        </Field>
        <Field id="company" label="شرکت" error={errors.company} hint="اختیاری">
          <input id="company" name="company" autoComplete="organization" className={fieldClass} aria-invalid={Boolean(errors.company)} />
        </Field>
        <Field id="phone" label="تلفن" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={fieldClass} aria-invalid={Boolean(errors.phone)} placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
        </Field>
        <Field id="email" label="ایمیل" error={errors.email} hint="اختیاری">
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} aria-invalid={Boolean(errors.email)} />
        </Field>
      </div>

      <Field id="topic" label="نوع درخواست" required error={errors.topic}>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value as Topic)}
          className={fieldClass}
          aria-invalid={Boolean(errors.topic)}
        >
          {topics.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="subject" label="موضوع درخواست" required error={errors.subject}>
        <input id="subject" name="subject" required className={fieldClass} aria-invalid={Boolean(errors.subject)} />
      </Field>

      <Field id="contactMethod" label="روش ترجیحی تماس" required error={errors.contactMethod}>
        <select
          id="contactMethod"
          name="contactMethod"
          value={contactMethod}
          onChange={(event) => setContactMethod(event.target.value as ContactMethod)}
          className={fieldClass}
          aria-invalid={Boolean(errors.contactMethod)}
        >
          {contactMethods.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="product" label="محصول مرتبط" error={errors.product} hint="اختیاری">
        <select
          id="product"
          name="product"
          value={product}
          onChange={(event) => setProduct(event.target.value)}
          className={fieldClass}
          aria-invalid={Boolean(errors.product)}
        >
          <option value="">انتخاب نشده</option>
          {products.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="توضیحات تکمیلی" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={`${fieldClass} h-auto py-3 leading-7`}
          aria-invalid={Boolean(errors.message)}
          placeholder="نوع تجهیز، کاربرد، مقدار تقریبی یا پرسش‌تان را بنویسید."
        />
      </Field>

      {formError ? (
        <p role="alert" className="border border-danger/30 bg-danger/10 px-4 py-3 text-sm leading-7 text-danger dark:text-[#f0b4ae]">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-navy px-6 text-sm font-medium text-ivory disabled:opacity-60 dark:bg-ivory dark:text-navy"
      >
        {pending ? "در حال بررسی" : "ثبت درخواست"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-medium text-navy dark:text-ivory">
        <span>{label}</span>
        {required ? <span className="text-bronze-deep dark:text-bronze-light">الزامی</span> : null}
        {hint ? <span className="font-normal text-muted dark:text-stone">{hint}</span> : null}
      </label>
      <div aria-describedby={error ? errorId : undefined}>{children}</div>
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-danger dark:text-[#f0b4ae]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
