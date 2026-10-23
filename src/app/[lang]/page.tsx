import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Projects } from "@/components/home/Projects";
import { MaintenanceContracts } from "@/components/home/MaintenanceContracts";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { QuoteSection } from "@/components/home/QuoteSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <HowItWorks />
      <Projects />
      <MaintenanceContracts />
      <EmergencyCTA />
      <Testimonials />
      <FAQ />
      <QuoteSection />
    </>
  );
}
