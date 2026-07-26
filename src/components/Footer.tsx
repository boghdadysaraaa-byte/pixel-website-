const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", icon: "IG" },
  { label: "Facebook", href: "#", icon: "FB" },
  { label: "TikTok", href: "#", icon: "TT" },
  { label: "Behance", href: "#", icon: "BE" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-line/70 bg-ink-soft/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center">
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-line text-xs font-bold text-muted transition hover:border-accent hover:text-accent"
              title={`${social.label} (placeholder — استبدليه بالرابط الحقيقي)`}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Pixel. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
