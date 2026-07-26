"use client";

import {
  deleteClientAction,
  setPaymentStatusAction,
  uploadClientOriginalAction,
  uploadClientPreviewAction,
} from "@/app/admin/actions";
import { PAYMENT_STATUS_LABELS, type ClientProject } from "@/lib/types";

const STATUS_STYLE: Record<ClientProject["payment_status"], string> = {
  none: "text-muted border-ink-line",
  pending: "text-yellow-300 border-yellow-300/60",
  paid: "text-accent border-accent",
};

export function ClientRow({ client }: { client: ClientProject }) {
  return (
    <div className="rounded-xl border border-ink-line bg-ink-soft/50 p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-paper">{client.project_name}</h3>
          <p className="mt-1 text-xs text-muted">
            كود الدخول:{" "}
            <span dir="ltr" className="rounded bg-ink px-2 py-0.5 font-mono text-accent">
              {client.access_code}
            </span>
          </p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLE[client.payment_status]}`}
        >
          {PAYMENT_STATUS_LABELS[client.payment_status]}
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted">
        <span>معاينة: {client.preview_path ? "متاحة ✓" : "لسه مفيش"}</span>
        <span>ملف أصلي: {client.download_path ? "متاح ✓" : "لسه مفيش"}</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <form action={uploadClientPreviewAction} className="flex items-center gap-2">
          <input type="hidden" name="client_id" value={client.id} />
          <input
            type="file"
            name="preview_file"
            required
            accept="video/*,image/*"
            className="flex-1 text-xs text-muted file:ml-2 file:rounded-full file:border-0 file:bg-ink-line file:px-3 file:py-1.5 file:text-xs file:text-paper"
          />
          <button
            type="submit"
            className="rounded-full border border-ink-line px-3 py-1.5 text-xs font-semibold text-paper hover:border-accent"
          >
            رفع معاينة
          </button>
        </form>

        <form action={uploadClientOriginalAction} className="flex items-center gap-2">
          <input type="hidden" name="client_id" value={client.id} />
          <input
            type="file"
            name="original_file"
            required
            className="flex-1 text-xs text-muted file:ml-2 file:rounded-full file:border-0 file:bg-ink-line file:px-3 file:py-1.5 file:text-xs file:text-paper"
          />
          <button
            type="submit"
            className="rounded-full border border-ink-line px-3 py-1.5 text-xs font-semibold text-paper hover:border-accent"
          >
            رفع النسخة الأصلية
          </button>
        </form>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {client.payment_status !== "paid" ? (
            <form action={setPaymentStatusAction}>
              <input type="hidden" name="client_id" value={client.id} />
              <input type="hidden" name="status" value="paid" />
              <button
                type="submit"
                disabled={!client.download_path}
                title={!client.download_path ? "ارفعي الملف الأصلي الأول" : undefined}
                className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-ink transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                تفعيل التحميل
              </button>
            </form>
          ) : (
            <form action={setPaymentStatusAction}>
              <input type="hidden" name="client_id" value={client.id} />
              <input type="hidden" name="status" value="none" />
              <button
                type="submit"
                className="rounded-full border border-ink-line px-4 py-1.5 text-xs text-muted hover:border-accent-2 hover:text-accent-2"
              >
                تراجع عن التفعيل
              </button>
            </form>
          )}
          {client.payment_status === "none" && (
            <form action={setPaymentStatusAction}>
              <input type="hidden" name="client_id" value={client.id} />
              <input type="hidden" name="status" value="pending" />
              <button
                type="submit"
                className="rounded-full border border-ink-line px-4 py-1.5 text-xs text-muted hover:border-accent"
              >
                وضع &quot;في انتظار الدفع&quot;
              </button>
            </form>
          )}
        </div>

        <form
          action={deleteClientAction}
          onSubmit={(e) => {
            if (!confirm(`متأكدة إنك عايزة تحذفي مشروع "${client.project_name}"؟`)) {
              e.preventDefault();
            }
          }}
        >
          <input type="hidden" name="id" value={client.id} />
          <button type="submit" className="text-xs text-muted hover:text-accent-2">
            حذف المشروع
          </button>
        </form>
      </div>
    </div>
  );
}
