"use client";

import { useActionState } from "react";
import { deleteCategoryAction, saveCategoryAction, type FormState } from "@/app/admin/actions";
import { fieldClass, SubmitButton } from "@/components/admin/Fields";

const empty: FormState = { error: "" };

function CategoryEditor({
  kind,
  item,
}: {
  kind: "product" | "article";
  item?: { slug: string; name: string; description: string };
}) {
  const [state, action] = useActionState(saveCategoryAction, empty);
  return (
    <form action={action} className="space-y-3 border border-stone/35 bg-white p-4 dark:border-white/10 dark:bg-[#16181d]">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="previousSlug" value={item?.slug ?? ""} />
      {state.error ? <p className="text-sm text-danger">{state.error}</p> : null}
      <div className="grid gap-3 md:grid-cols-2">
        <input name="name" required defaultValue={item?.name ?? ""} placeholder="نام دسته" className={fieldClass} />
        <input name="slug" required defaultValue={item?.slug ?? ""} placeholder="english-slug" className={fieldClass} dir="ltr" />
      </div>
      <textarea name="description" defaultValue={item?.description ?? ""} rows={2} placeholder="توضیح کوتاه" className={fieldClass} />
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton label={item ? "ذخیره دسته" : "افزودن دسته"} />
        {item ? (
          <button
            type="submit"
            formAction={deleteCategoryAction}
            formNoValidate
            className="text-sm text-danger"
            onClick={(event) => {
              if (!window.confirm("این دسته حذف شود؟")) event.preventDefault();
            }}
          >
            حذف
          </button>
        ) : null}
      </div>
    </form>
  );
}

export function CategoryManager({
  kind,
  items,
}: {
  kind: "product" | "article";
  items: { slug: string; name: string; description: string }[];
}) {
  return (
    <div className="space-y-4">
      <CategoryEditor kind={kind} />
      {items.map((item) => (
        <CategoryEditor key={item.slug} kind={kind} item={item} />
      ))}
    </div>
  );
}
