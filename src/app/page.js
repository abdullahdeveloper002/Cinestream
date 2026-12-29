import { IntroOverlay, IntroProvider } from "@/modules/intro";
import { HeroSection } from "@/modules/hero";
import { FeaturesSection } from "@/modules/features";
import { TasteSection } from "@/modules/taste";
import { ProductionSection } from "@/modules/production";
import { PopularSection } from "@/modules/popular";
import { PlansSection } from "@/modules/plans";
import { DevicesSection } from "@/modules/devices";
import { FaqSection } from "@/modules/faq";
import { NewsletterSection } from "@/modules/newsletter";
import { Footer } from "@/modules/footer";

export default function HomePage() {
  return (
    <IntroProvider>
      <IntroOverlay />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TasteSection />
        <ProductionSection />
        <PopularSection />
        <PlansSection />
        <DevicesSection />
        <FaqSection />
        <NewsletterSection />
      </main>
      <Footer />
    </IntroProvider>
  );
}
