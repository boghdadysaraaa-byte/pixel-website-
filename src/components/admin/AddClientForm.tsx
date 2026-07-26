"use client";

import { useRef } from "react";
import { addClientAction } from "@/app/admin/actions";

export function AddClientForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await addClientAction(formData);
        formRef.current?.reset();
      }}
      className="grid gap-3 sm:grid-cols-2"
    >
      <input
        name="project_name"
        required
        placeholder="اسم المشروع"
        className="rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      />
      <input
        name="access_code"
        placeholder="كود الدخول (سيبيه فاضي عشان يتولّد تلقائي)"
        dir="ltr"
        className="rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      />
      <select
        name="preview_kind"
        defaultValue="video"
        className="rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      >
        <option value="video">معاينة فيديو</option>
        <option value="poster">معاينة بوستر/تصميم</option>
      </select>
      <input
        type="file"
        name="preview_file"
        accept="video/*,image/*"
        className="rounded-lg border border-ink-line bg-ink px-3 py-2 text-xs text-muted file:ml-2 file:rounded-full file:border-0 file:bg-ink-line file:px-3 file:py-1.5 file:text-xs file:text-paper"
      />
      <button
        type="submit"
        className="sm:col-span-2 w-fit rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-ink transition hover:opacity-90"
      >
        إضافة مشروع عميل
      </button>
    </form>
  );
}
