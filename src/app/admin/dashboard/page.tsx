import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/session";
import { logoutAdminAction } from "@/app/admin/actions";
import { getAllClientsForAdmin, getAllPortfolioItemsForAdmin, portfolioCoverUrl } from "@/lib/data";
import { Logo } from "@/components/Logo";
import { ClientRow } from "@/components/admin/ClientRow";
import { PortfolioItemCard } from "@/components/admin/PortfolioItemCard";
import { AddClientForm } from "@/components/admin/AddClientForm";
import { AddPortfolioItemForm } from "@/components/admin/AddPortfolioItemForm";

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin");

  let loadError: string | null = null;
  let clients: Awaited<ReturnType<typeof getAllClientsForAdmin>> = [];
  let portfolioItems: Awaited<ReturnType<typeof getAllPortfolioItemsForAdmin>> = [];

  try {
    [clients, portfolioItems] = await Promise.all([
      getAllClientsForAdmin(),
      getAllPortfolioItemsForAdmin(),
    ]);
  } catch (err) {
    loadError = err instanceof Error ? err.message : "حصل خطأ غير متوقع.";
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-5xl flex-1 flex-col px-5 py-10">
      <div className="mb-10 flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <form action={logoutAdminAction}>
          <button type="submit" className="text-sm text-muted hover:text-accent">
            خروج
          </button>
        </form>
      </div>

      {loadError && (
        <div className="mb-8 rounded-xl border border-accent-2/60 bg-accent-2/10 p-5 text-sm text-accent-2">
          <p className="mb-1 font-bold">لوحة التحكم مش متصلة بـ Supabase لسه</p>
          <p className="text-accent-2/90">{loadError}</p>
          <p className="mt-2 text-muted">
            راجعي ملف README الخاص بخطوات ربط Supabase (متغيرات SUPABASE_URL و
            SUPABASE_SERVICE_ROLE_KEY وملف supabase/schema.sql).
          </p>
        </div>
      )}

      <section className="mb-14">
        <h2 className="mb-4 text-2xl font-black">عملاء ومشاريع</h2>
        <div className="mb-6 rounded-xl border border-ink-line bg-ink-soft/30 p-5">
          <AddClientForm />
        </div>
        <div className="flex flex-col gap-4">
          {clients.length === 0 && !loadError && (
            <p className="text-sm text-muted">لسه مفيش مشاريع عملاء مضافة.</p>
          )}
          {clients.map((client) => (
            <ClientRow key={client.id} client={client} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-black">البورتفوليو العام</h2>
        <div className="mb-6 rounded-xl border border-ink-line bg-ink-soft/30 p-5">
          <AddPortfolioItemForm />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.length === 0 && !loadError && (
            <p className="text-sm text-muted">لسه مفيش أعمال مضافة — الموقع هيعرض placeholders.</p>
          )}
          {portfolioItems.map((item) => (
            <PortfolioItemCard
              key={item.id}
              item={item}
              coverUrl={item.cover_path ? portfolioCoverUrl(item) : null}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
