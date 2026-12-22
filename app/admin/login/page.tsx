"use client";

import { useActionState } from "react";
import { loginAction, type FormState } from "@/app/admin/actions";
import { fieldClass, SubmitButton } from "@/components/admin/Fields";

const empty: FormState = { error: "" };

export default function AdminLoginPage() {
  const [state, action] = useActionState(loginAction, empty);

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
      <p className="text-sm text-bronze-deep">ماروسپند صنعت</p>
      <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-ivory">ورود به پنل</h1>
      <p className="mt-3 text-sm leading-7 text-muted">فقط کاربران مجاز. رمز در فایل محیطی سرور است و در صفحه ذخیره نمی‌شود.</p>
      <form action={action} className="mt-8 space-y-4 border border-stone/35 bg-white p-6 dark:border-white/10 dark:bg-[#16181d]">
        {state.error ? (
          <p role="alert" className="text-sm text-danger">
            {state.error}
          </p>
        ) : null}
        <label className="block text-sm">
          <span className="mb-1 block font-medium">نام کاربری</span>
          <input name="username" autoComplete="username" required className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">رمز عبور</span>
          <input name="password" type="password" autoComplete="current-password" required className={fieldClass} />
        </label>
        <SubmitButton label="ورود" />
      </form>
    </div>
  );
}
