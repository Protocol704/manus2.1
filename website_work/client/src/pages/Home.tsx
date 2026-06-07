/*
 * HOME PAGE — Protocol 704 Landing Page
 * Design: Brutalist Signal / War Room Intelligence
 * Sections: Hero → VSL → Features → Differentiation → Protocol → Social Proof → CTA → Footer
 */
import NoiseOverlay from "@/components/NoiseOverlay";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VSLSection from "@/components/VSLSection";
import FeaturesSection from "@/components/FeaturesSection";
import DifferentiationSection from "@/components/DifferentiationSection";
import ProtocolSection from "@/components/ProtocolSection";
import SocialProofSection from "@/components/SocialProofSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: '#0c1019' }}>
      <NoiseOverlay />
      <Navbar />
      <HeroSection />
      <VSLSection />
      <FeaturesSection />
      <DifferentiationSection />
      <ProtocolSection />
      <SocialProofSection />
      <CTASection />
      <Footer />
    </div>
  );
}
