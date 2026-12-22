"use client";

import { useActionState } from "react";
import { deleteArticleAction, saveArticleAction, type FormState } from "@/app/admin/actions";
import type { Article, ArticleCategory } from "@/lib/content";
import { fieldClass, SubmitButton } from "@/components/admin/Fields";
import { ImageField } from "@/components/admin/ImageField";

const empty: FormState = { error: "" };

export function ArticleForm({ article, categories }: { article?: Article; categories: ArticleCategory[] }) {
  const [state, action] = useActionState(saveArticleAction, empty);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="originalSlug" value={article?.slug ?? ""} />
      {state.error ? (
        <p role="alert" className="border border-danger/40 px-4 py-3 text-sm text-danger">
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">عنوان</span>
          <input name="title" required defaultValue={article?.title ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">شناسه انگلیسی</span>
          <input name="slug" required defaultValue={article?.slug ?? ""} className={fieldClass} dir="ltr" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">دسته</span>
          <select name="categorySlug" defaultValue={article?.categorySlug ?? categories[0]?.slug} className={fieldClass}>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">تاریخ انتشار</span>
          <input name="publishedAt" type="date" required defaultValue={article?.publishedAt ?? today} className={fieldClass} dir="ltr" />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={article?.published ?? true} />
        منتشر شود
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">خلاصه</span>
        <textarea name="excerpt" required defaultValue={article?.excerpt ?? ""} rows={3} className={fieldClass} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">متن</span>
        <textarea name="body" required defaultValue={article?.body ?? ""} rows={14} className={fieldClass} />
        <span className="mt-1 block text-xs text-muted">پاراگراف‌ها را با یک خط خالی جدا کنید.</span>
      </label>
      <ImageField name="cover" label="تصویر شاخص" initial={article?.cover ?? ""} altName="coverAlt" initialAlt={article?.coverAlt ?? ""} />
      <SubmitButton label="ذخیره مقاله" />
      {article ? (
        <button
          type="submit"
          formAction={deleteArticleAction}
          formNoValidate
          className="mr-4 text-sm text-danger"
          onClick={(event) => {
            if (!window.confirm("این مقاله حذف شود؟")) event.preventDefault();
          }}
        >
          حذف مقاله
        </button>
      ) : null}
    </form>
  );
}
