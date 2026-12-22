"use client";

import { useActionState } from "react";
import type { Category, Product } from "@/data/products";
import { deleteProductAction, saveProductAction, type FormState } from "@/app/admin/actions";
import { fieldClass, SubmitButton } from "@/components/admin/Fields";
import { ImageField } from "@/components/admin/ImageField";

const empty: FormState = { error: "" };

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action] = useActionState(saveProductAction, empty);
  const specs = product?.specs ?? [
    { label: "گرید", value: "" },
    { label: "گرانروی", value: "" },
    { label: "استاندارد", value: "" },
    { label: "بسته‌بندی", value: "" },
  ];
  const selected = new Set(product?.categorySlugs?.length ? product.categorySlugs : product ? [product.categorySlug] : []);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="originalSlug" value={product?.slug ?? ""} />
      {state.error ? (
        <p role="alert" className="border border-danger/40 px-4 py-3 text-sm text-danger">
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">نام</span>
          <input name="name" required defaultValue={product?.name ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">شناسه انگلیسی</span>
          <input name="slug" required defaultValue={product?.slug ?? ""} className={fieldClass} dir="ltr" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">خلاصه</span>
        <textarea name="summary" required defaultValue={product?.summary ?? ""} rows={3} className={fieldClass} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">توضیح</span>
        <textarea name="description" defaultValue={product?.description ?? ""} rows={5} className={fieldClass} />
      </label>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">دسته‌ها</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {categories.map((category) => (
            <label key={category.slug} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="categorySlugs" value={category.slug} defaultChecked={selected.has(category.slug)} />
              {category.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">رنگ کارت</span>
          <select name="tone" defaultValue={product?.tone ?? "navy"} className={fieldClass}>
            <option value="navy">سرمه‌ای</option>
            <option value="bronze">برنزی</option>
            <option value="steel">فولادی</option>
            <option value="charcoal">ذغالی</option>
          </select>
        </label>
        <label className="flex items-center gap-2 self-end text-sm">
          <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} />
          نمایش در محصولات منتخب صفحه خانه
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">کاربردها، هر کدام در یک خط</span>
        <textarea name="uses" defaultValue={product?.uses.join("\n") ?? ""} rows={4} className={fieldClass} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">ویژگی‌ها، هر کدام در یک خط</span>
        <textarea name="features" defaultValue={product?.features.join("\n") ?? ""} rows={4} className={fieldClass} />
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        {specs.slice(0, 4).map((spec, index) => (
          <div key={index} className="grid grid-cols-2 gap-2">
            <input name={`specLabel${index}`} defaultValue={spec.label} className={fieldClass} aria-label={`عنوان مشخصه ${index + 1}`} />
            <input name={`specValue${index}`} defaultValue={spec.value} className={fieldClass} aria-label={`مقدار مشخصه ${index + 1}`} />
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((index) => (
          <fieldset key={index} className="space-y-2 border border-stone/30 p-3">
            <legend className="px-1 text-sm">بسته نمونه {index + 1}</legend>
            <input type="hidden" name={`optionId${index}`} value={product?.options[index]?.id ?? `pack-${index + 1}`} />
            <input name={`optionLabel${index}`} defaultValue={product?.options[index]?.label ?? ""} placeholder="نام بسته" className={fieldClass} />
            <input name={`optionPrice${index}`} defaultValue={product?.options[index]?.price ?? ""} placeholder="قیمت نمونه" inputMode="numeric" className={fieldClass} dir="ltr" />
          </fieldset>
        ))}
      </div>
      <ImageField name="image" label="تصویر محصول" initial={product?.images[0]?.src ?? ""} altName="imageAlt" initialAlt={product?.images[0]?.alt ?? ""} />
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton label="ذخیره محصول" />
      </div>
      {product ? (
        <button
          type="submit"
          formAction={deleteProductAction}
          formNoValidate
          className="text-sm text-danger"
          onClick={(event) => {
            if (!window.confirm("این محصول حذف شود؟")) event.preventDefault();
          }}
        >
          حذف محصول
        </button>
      ) : null}
    </form>
  );
}
