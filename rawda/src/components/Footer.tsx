import Link from "next/link";
import { Logo } from "./Logo";

const POLICY_LINKS = [
  { href: "/contact", label: "اتصل بنا" },
  { href: "/policies/cancellation", label: "سياسة الإلغاء" },
  { href: "/policies/returns", label: "سياسة الاسترجاع" },
  { href: "/policies/privacy", label: "سياسة الخصوصية" },
  { href: "/policies/terms", label: "الشروط والأحكام" },
];

const SOCIALS = [
  { label: "فيسبوك", href: "#", icon: "f" },
  { label: "انستجرام", href: "#", icon: "ig" },
  { label: "تيك توك", href: "#", icon: "tt" },
  { label: "واتساب", href: "#", icon: "wa" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink/60">
              روضة متجر أزياء محجبات — حجابات وعبايات وفساتين محتشمة بخامات
              مختارة بعناية وتصميم هادئ يليق بيكِ.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-ink">
              روابط مهمة
            </h4>
            <ul className="mt-4 space-y-2.5">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/60 transition hover:text-primary-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-ink">الأقسام</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/shop?category=hijabs" className="text-sm text-ink/60 transition hover:text-primary-dark">
                  حجابات
                </Link>
              </li>
              <li>
                <Link href="/shop?category=abayas" className="text-sm text-ink/60 transition hover:text-primary-dark">
                  عبايات
                </Link>
              </li>
              <li>
                <Link href="/shop?category=dresses" className="text-sm text-ink/60 transition hover:text-primary-dark">
                  فساتين
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-ink">تابعينا</h4>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink transition hover:bg-primary hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-ink/10 pt-6 text-center text-xs text-ink/40">
          © {new Date().getFullYear()} روضة. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
