import type { Metadata } from "next";
import HeroSection          from "@/components/sections/hero/HeroSection";
import DestinationsSection  from "@/components/sections/DestinationsSection";
import WhyUsSection         from "@/components/sections/WhyUsSection";
import HowItWorksSection    from "@/components/sections/HowItWorksSection";
import TestimonialsSection  from "@/components/sections/TestimonialsSection";
import CtaBannerSection     from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Study Abroad with Confidence — GlobeTrek Consultants",
  description:
    "Pakistan's most trusted study-abroad consultancy. Expert guidance from inquiry to visa approval. Turkey, UK, Malaysia, Canada & Europe. Free consultation.",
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
