import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800", "900"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "روضة | أزياء محجبات",
  description:
    "روضة — متجر أزياء محجبات: حجابات، عبايات، وفساتين محتشمة بلمسة عصرية هادئة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-body">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
