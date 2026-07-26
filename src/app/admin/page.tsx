import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/session";
import { loginAdminAction } from "@/app/admin/actions";
import { Logo } from "@/components/Logo";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthenticated()) redirect("/admin/dashboard");
  const { error } = await searchParams;

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-20">
      <Link href="/" className="mb-8">
        <Logo />
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-ink-line bg-ink-soft/60 p-8">
        <h1 className="mb-6 text-center text-xl font-bold">لوحة تحكم Pixel</h1>

        <form action={loginAdminAction} className="flex flex-col gap-4">
          <input
            name="password"
            type="password"
            required
            autoFocus
            placeholder="الباسورد"
            className="rounded-lg border border-ink-line bg-ink px-4 py-3 text-center text-sm text-paper outline-none focus:border-accent"
          />
          {error && (
            <p className="text-center text-sm text-accent-2">
              الباسورد غير صحيح.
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
    </main>
  );
}
