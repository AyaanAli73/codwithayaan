import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PortfolioSections from "@/components/PortfolioSections";
import Preloader from "@/components/Preloader";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#141413]">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <PortfolioSections />
      </main>
    </div>
  );
}
