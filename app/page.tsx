import { ClientsSection } from "@/components/features/home/clients/ClientsSection";
import { CTASection } from "@/components/features/home/cta/CTASection";
import { FAQSection } from "@/components/features/home/faq/FAQSection";
import { Hero } from "@/components/features/home/hero/Hero";
import { HowItWorks } from "@/components/features/home/how-it-works/HowItWorks";
import { InsideMoveSection } from "@/components/features/home/move-section/InsideMoveSection";
import { QuoteSection } from "@/components/features/home/quote/QuoteSection";
import { ReviewsSection } from "@/components/features/home/reviews/ReviewsSection";
import { ServicesSection } from "@/components/features/home/services/ServicesSection";
import { WhyChooseUs } from "@/components/features/home/why-choose-us/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <div className="hero-stack">
        <Hero />
        {/* The quote panel sits inside the hero on wide screens and flows below on mobile. */}
        <QuoteSection />
      </div>

      {/* Real moving moments, then the services customers come to compare. */}
      <InsideMoveSection />
      <ServicesSection />

      {/* Customer proof and a clear account of how each move is handled. */}
      <ReviewsSection />
      <HowItWorks />
      <ClientsSection />
      <WhyChooseUs />

      {/* FAQ */}
      <FAQSection />

      {/* CTA */}
      <CTASection />
    </div>
  );
}
