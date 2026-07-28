import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShopContent } from "@/components/shop/ShopContent";

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Suspense fallback={null}>
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
