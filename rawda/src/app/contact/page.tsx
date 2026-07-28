import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h1 className="text-center font-heading text-3xl font-black text-ink">
            اتصلي بنا
          </h1>
          <p className="mt-3 text-center text-sm text-ink/60">
            عندك سؤال عن طلب أو منتج؟ إحنا هنا عشان نساعدك
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <a
              href="#"
              className="rounded-2xl bg-white p-6 text-center transition hover:shadow-md"
            >
              <span className="text-3xl">💬</span>
              <h3 className="mt-3 font-heading text-sm font-bold text-ink">واتساب</h3>
              <p className="mt-1 text-xs text-ink/50">رد سريع خلال دقائق</p>
            </a>
            <a
              href="mailto:hello@rawda.example"
              className="rounded-2xl bg-white p-6 text-center transition hover:shadow-md"
            >
              <span className="text-3xl">✉️</span>
              <h3 className="mt-3 font-heading text-sm font-bold text-ink">إيميل</h3>
              <p className="mt-1 text-xs text-ink/50">hello@rawda.example</p>
            </a>
          </div>

          <form className="mt-10 space-y-4 rounded-2xl bg-white p-6">
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-ink">الاسم</span>
              <input
                type="text"
                placeholder="اسمك"
                className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-primary focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-ink">رسالتك</span>
              <textarea
                rows={4}
                placeholder="اكتبي رسالتك هنا..."
                className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              إرسال
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
