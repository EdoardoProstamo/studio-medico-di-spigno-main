import { HeroSection } from "@/components/HeroSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServicesPreview } from "@/components/ServicesPreview";
import { StrengthsSection } from "@/components/StrengthsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <main>
      <HeroSection />
      <ReviewsSection />
      <ServicesPreview />
      <StrengthsSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
};

export default Index;
