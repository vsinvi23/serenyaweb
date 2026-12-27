import HeroSection from "@/components/ui/hero-section";
import TrustStrip from "@/components/ui/trust-strip";
import Services from "@/components/ui/services";
import Howweworks from "@/components/ui/howweworks";
import CTABanner from "@/components/ui/cta-banner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <TrustStrip />
      <Services />
      <Howweworks />
      <CTABanner />
    </div>
  );
};

export default Index;