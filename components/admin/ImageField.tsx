"use client";

import { useState } from "react";
import { uploadImageAction } from "@/app/admin/actions";
import { fieldClass } from "@/components/admin/Fields";

export function ImageField({
  name,
  label,
  initial,
  altName,
  initialAlt,
}: {
  name: string;
  label: string;
  initial: string;
  altName: string;
  initialAlt: string;
}) {
  const [src, setSrc] = useState(initial);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setPending(true);
    setMessage("");
    const data = new FormData();
    data.set("file", file);
    const result = await uploadImageAction(data);
    setPending(false);
    if (result.error || !result.path) {
      setMessage(result.error || "بارگذاری انجام نشد.");
      return;
    }
    setSrc(result.path);
    setMessage("تصویر بارگذاری شد.");
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-navy dark:text-ivory">{label}</span>
        <input name={name} value={src} onChange={(event) => setSrc(event.target.value)} className={fieldClass} placeholder="/uploads/..." />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-navy dark:text-ivory">متن جایگزین تصویر</span>
        <input name={altName} defaultValue={initialAlt} className={fieldClass} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-navy dark:text-ivory">بارگذاری تصویر</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => onFile(event.target.files?.[0])}
          className="block w-full text-sm"
        />
      </label>
      {pending ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
      {message ? <p className="text-sm text-navy dark:text-ivory">{message}</p> : null}
      {src ? <img src={src} alt="" className="h-28 w-auto border border-stone/30 object-contain" /> : null}
    </div>
  );
}
