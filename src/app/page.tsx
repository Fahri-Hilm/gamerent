import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import GameMarquee from "@/components/GameMarquee";
import StatsSection from "@/components/StatsSection";
import Navbar from "@/components/Navbar";
import FloatingWA from "@/components/FloatingWA";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Gallery from "@/components/Gallery";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Preloader />
      <Navbar />
      <Hero />
      <GameMarquee />
      <Services />
      <StatsSection />
      <Gallery />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
      <FloatingWA />
    </main>
  );
}
