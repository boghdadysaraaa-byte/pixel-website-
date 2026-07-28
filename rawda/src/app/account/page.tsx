import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function AccountPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-md px-4 py-24 text-center sm:px-6">
          <h1 className="font-heading text-2xl font-black text-ink">حسابي</h1>
          <p className="mt-2 text-sm text-ink/60">
            سجّلي دخولك برقم موبايلك لمتابعة طلباتك السابقة
          </p>

          <form className="mt-8 space-y-4 rounded-2xl bg-white p-6 text-right">
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-ink">رقم الموبايل</span>
              <input
                type="tel"
                placeholder="01xxxxxxxxx"
                className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              إرسال كود الدخول
            </button>
          </form>
          <p className="mt-4 text-xs text-ink/40">
            التسجيل اختياري — يقدر العميل يشتري كضيف من غير حساب.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
