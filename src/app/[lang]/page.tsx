import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { PopularLinks } from "@/components/home/PopularLinks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Projects } from "@/components/home/Projects";
import { MaintenanceContracts } from "@/components/home/MaintenanceContracts";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { QuoteSection } from "@/components/home/QuoteSection";
import { QuickAnswers } from "@/components/home/QuickAnswers";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";
import type { Metadata } from "next";
import { isLocale, languageAlternates, localizePath } from "@/i18n/config";
import { organizationId, websiteId } from "@/lib/schema";

// Canonical and hreflang for the homepage (title and description come from the layout).
export async function generateMetadata(props: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return {
    alternates: {
      canonical: localizePath("/", lang),
      languages: languageAlternates("/", siteConfig.url),
      // Markdown version of the homepage for AI agents.
      types: { "text/markdown": lang === "ar" ? "/index.ar.md" : "/index.md" },
    },
  };
}

export default async function Home() {
  const { locale, t } = await getLocalized();
  // Marks the headline and the quick answers as the parts suited to being read aloud.
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}${localizePath("/", locale)}#webpage`,
    name: t("Property Maintenance & Technical Services Dubai"),
    url: `${siteConfig.url}${localizePath("/", locale)}`,
    inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
    isPartOf: { "@id": websiteId(locale) },
    about: { "@id": organizationId(locale) },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable]"],
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <Hero />
      <TrustBar />
      <QuickAnswers />
      <ServicesGrid />
      <PopularLinks />
      <WhyChooseUs />
      <HowItWorks />
      <Projects />
      <MaintenanceContracts />
      <EmergencyCTA />
      <Testimonials limit={6} />
      <FAQ />
      <QuoteSection />
    </>
  );
}
