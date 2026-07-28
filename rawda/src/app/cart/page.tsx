import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartContent } from "@/components/cart/CartContent";

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CartContent />
      </main>
      <Footer />
    </>
  );
}
