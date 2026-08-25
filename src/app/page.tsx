import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechnologyMarquee } from "@/components/sections/TechnologyMarquee";
import { JourneySection } from "@/components/sections/JourneySection";
import { Web3Section } from "@/components/sections/Web3Section";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { PrincipleSection } from "@/components/sections/PrincipleSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { BackToTop } from "@/components/ui/BackToTop";

/**
 * Single page, section order preserved exactly from the source:
 * Header -> Hero -> About -> Marquee -> Journey -> Web3 -> Expertise
 * -> Principle -> Contact -> Footer -> Back to top.
 */
export default function HomePage() {
  return (
    <>
      <Header />

      <main id="top">
        <HeroSection />
        <AboutSection />
        <TechnologyMarquee />
        <JourneySection />
        <Web3Section />
        <ExpertiseSection />
        <PrincipleSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
