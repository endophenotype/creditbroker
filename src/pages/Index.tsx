import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import ProcessSection from "@/components/ProcessSection";
import CalculatorSection from "@/components/CalculatorSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";
import InfoModal from "@/components/InfoModal";
const Index = () => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalContent, setInfoModalContent] = useState<"privacy" | "terms">(
    "privacy"
  );
  const handlePrivacyClick = () => {
    setInfoModalContent("privacy");
    setIsInfoModalOpen(true);
  };
  const handleTermsClick = () => {
    setInfoModalContent("terms");
    setIsInfoModalOpen(true);
  };
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <CalculatorSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <PartnersSection />
      <Footer
        onPrivacyClick={handlePrivacyClick}
        onTermsClick={handleTermsClick}
      />
      <InfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title={
          infoModalContent === "privacy"
            ? "Политика конфиденциальности"
            : "Условия использования"
        }
        content={infoModalContent}
      />
    </div>
  );
};

export default Index;
