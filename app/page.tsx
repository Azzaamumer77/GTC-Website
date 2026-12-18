import type { Metadata } from "next";
import HeroSection          from "@/components/sections/hero/HeroSection";
import DestinationsSection  from "@/components/sections/DestinationsSection";
import WhyUsSection         from "@/components/sections/WhyUsSection";
import HowItWorksSection    from "@/components/sections/HowItWorksSection";
import TestimonialsSection  from "@/components/sections/TestimonialsSection";
import CtaBannerSection     from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Study in Turkey — Search 1,000+ Programs | GlobeTrek Consultants",
  description:
    "Search every degree available in Turkey — Bachelor, Master, PhD and Associate. Compare universities, fees and intakes, with free expert guidance from application to visa.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DestinationsSection />
      <WhyUsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CtaBannerSection />
    </>
  );
}
