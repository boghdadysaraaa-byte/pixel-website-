"use client";

import { useRef } from "react";
import { addPortfolioItemAction } from "@/app/admin/actions";

export function AddPortfolioItemForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await addPortfolioItemAction(formData);
        formRef.current?.reset();
      }}
      className="grid gap-3 sm:grid-cols-2"
    >
      <input
        name="title"
        required
        placeholder="اسم المشروع"
        className="rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      />
      <select
        name="kind"
        defaultValue="video"
        className="rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      >
        <option value="video">فيديو</option>
        <option value="poster">بوستر</option>
        <option value="media">ميديا باينج</option>
      </select>
      <textarea
        name="description"
        placeholder="وصف قصير"
        rows={2}
        className="sm:col-span-2 rounded-lg border border-ink-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-accent"
      />
      <input
        type="file"
        name="cover"
        accept="image/*"
        className="rounded-lg border border-ink-line bg-ink px-3 py-2 text-xs text-muted file:ml-2 file:rounded-full file:border-0 file:bg-ink-line file:px-3 file:py-1.5 file:text-xs file:text-paper"
      />
      <button
        type="submit"
        className="w-fit rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-ink transition hover:opacity-90"
      >
        إضافة العمل
      </button>
    </form>
  );
}
