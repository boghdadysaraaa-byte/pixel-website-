import Link from "next/link";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/70 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/#home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href="/client"
          className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-ink transition hover:opacity-90"
        >
          دخول العميل
        </Link>
      </div>

      <nav className="flex items-center gap-6 overflow-x-auto border-t border-ink-line/70 px-5 py-2 md:hidden">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-xs font-medium text-muted"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
