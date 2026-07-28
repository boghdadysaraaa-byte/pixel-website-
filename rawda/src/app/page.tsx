import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedProducts />
        <WhyChooseUs />
        <FeaturedCategories />
      </main>
      <Footer />
    </>
  );
}
