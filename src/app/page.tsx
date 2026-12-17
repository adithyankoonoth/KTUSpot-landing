import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WhyWeExistSection } from "@/components/WhyWeExistSection";
import { StorySection } from "@/components/StorySection";
import { NoticeBoardSection } from "@/components/NoticeBoardSection";
import { PartnersSection } from "@/components/PartnersSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fbfdff] text-[#09172e]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#09172e] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <WhyWeExistSection />
        <StorySection />
        <NoticeBoardSection />
        <PartnersSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
