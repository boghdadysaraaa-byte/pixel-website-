import { redirect } from "next/navigation";
import { getAuthenticatedClientId } from "@/lib/session";
import { getClientProjectById, getClientPreviewUrl, getClientDownloadUrl } from "@/lib/data";
import { logoutClientAction } from "@/app/client/actions";
import { Logo } from "@/components/Logo";
import { env } from "@/lib/env";
import { whatsappDownloadLink } from "@/lib/config";
import { PAYMENT_STATUS_LABELS } from "@/lib/types";
import Link from "next/link";

export default async function ClientDashboardPage() {
  const clientId = await getAuthenticatedClientId();
  if (!clientId) redirect("/client");

  const project = await getClientProjectById(clientId);
  if (!project) redirect("/client?error=invalid");

  const [previewUrl, downloadUrl] = await Promise.all([
    getClientPreviewUrl(project),
    getClientDownloadUrl(project),
  ]);

  const statusColor =
    project.payment_status === "paid"
      ? "text-accent border-accent"
      : project.payment_status === "pending"
        ? "text-yellow-300 border-yellow-300/60"
        : "text-muted border-ink-line";

  return (
    <main className="mx-auto flex min-h-full w-full max-w-3xl flex-1 flex-col px-5 py-10">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <form action={logoutClientAction}>
          <button type="submit" className="text-sm text-muted hover:text-accent">
            خروج
          </button>
        </form>
      </div>

      <h1 className="mb-1 text-2xl font-black">{project.project_name}</h1>
      <span
        className={`mb-6 inline-block w-fit rounded-full border px-3 py-1 text-xs font-semibold ${statusColor}`}
      >
        حالة الفاتورة: {PAYMENT_STATUS_LABELS[project.payment_status]}
      </span>

      <div className="relative mb-8 overflow-hidden rounded-2xl border border-ink-line bg-ink-soft">
        {previewUrl ? (
          project.preview_kind === "video" ? (
            <video
              src={previewUrl}
              controls
              controlsList="nodownload"
              className="aspect-video w-full bg-black"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl} alt={project.project_name} className="w-full" />
          )
        ) : (
          <div className="flex aspect-video items-center justify-center text-muted">
            لسه مفيش معاينة متاحة — هتظهر هنا لما فريق Pixel يرفعها
          </div>
        )}

        {previewUrl && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="-rotate-12 rounded border border-white/30 bg-black/40 px-4 py-1 text-lg font-bold text-white/70 backdrop-blur-sm">
              معاينة - غير نهائي
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-ink-line bg-ink-soft/50 p-6">
        {downloadUrl ? (
          <>
            <p className="text-sm text-accent">
              تم تأكيد الدفع — النسخة الأصلية جاهزة للتحميل.
            </p>
            <a
              href={downloadUrl}
              className="w-fit rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink transition hover:opacity-90"
            >
              تحميل النسخة الأصلية
            </a>
          </>
        ) : (
          <>
            <p className="text-sm text-muted">
              بعد ما تحوّلي المبلغ المتفق عليه، ابعتي إسكرين شوت التحويل على
              واتساب. بمجرد ما فريق Pixel يتأكد من التحويل، هيفعّل زرار
              التحميل هنا تلقائيًا.
            </p>
            <a
              href={whatsappDownloadLink(env.whatsappNumber, project.project_name)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-full border border-accent px-6 py-3 text-sm font-bold text-accent transition hover:bg-accent hover:text-ink"
            >
              طلب التحميل عبر واتساب
            </a>
          </>
        )}
      </div>
    </main>
  );
}
