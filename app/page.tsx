import Hero from "@/components/Hero";
import Performances from "@/components/Performances";
import Order from "@/components/Order";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Performances />
      <Order />
      <Reviews />
      <Footer />
    </main>
  );
}