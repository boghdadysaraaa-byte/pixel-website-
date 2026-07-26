import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedClientId } from "@/lib/session";
import { loginClientAction } from "@/app/client/actions";
import { Logo } from "@/components/Logo";

const ERROR_MESSAGES: Record<string, string> = {
  invalid: "الكود اللي دخلتيه مش صحيح، اتأكدي منه مع فريق Pixel.",
  config: "الموقع لسه مش متصل بقاعدة البيانات. تواصلي مع فريق Pixel التقني.",
};

export default async function ClientLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const clientId = await getAuthenticatedClientId();
  if (clientId) redirect("/client/dashboard");

  const { error } = await searchParams;

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-20">
      <Link href="/" className="mb-8">
        <Logo />
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-ink-line bg-ink-soft/60 p-8">
        <h1 className="mb-2 text-center text-xl font-bold">بوابة العميل</h1>
        <p className="mb-6 text-center text-sm text-muted">
          ادخلي كود المشروع اللي وصلك من فريق Pixel
        </p>

        <form action={loginClientAction} className="flex flex-col gap-4">
          <input
            name="code"
            required
            autoFocus
            placeholder="كود الدخول"
            dir="ltr"
            className="rounded-lg border border-ink-line bg-ink px-4 py-3 text-center text-sm tracking-widest text-paper outline-none focus:border-accent"
          />
          {error && (
            <p className="text-center text-sm text-accent-2">
              {ERROR_MESSAGES[error] ?? "حصل خطأ، حاولي تاني."}
            </p>
          )}
          <button
            type="submit"
            className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink transition hover:opacity-90"
          >
            دخول
          </button>
        </form>
      </div>

      <Link href="/" className="mt-6 text-sm text-muted hover:text-accent">
        الرجوع للموقع الرئيسي
      </Link>
    </main>
  );
}
