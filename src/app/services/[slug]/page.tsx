import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getServiceBySlug, getRelatedServices, getServiceGalleryImages } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceHeroSplit } from "@/components/services/ServiceHeroSplit";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceSubServices } from "@/components/services/ServiceSubServices";
import { ServiceSubServicesShowcase } from "@/components/services/ServiceSubServicesShowcase";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceApproach } from "@/components/services/ServiceApproach";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceGuide } from "@/components/services/ServiceGuide";
import { ServiceInfographic } from "@/components/services/ServiceInfographic";
import { ServiceSeoContent } from "@/components/services/ServiceSeoContent";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceAreas } from "@/components/services/ServiceAreas";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ContentByline } from "@/components/trust/ContentByline";
import { QuoteSection } from "@/components/home/QuoteSection";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `${siteConfig.url}/services/${service.slug}`;
  const pageTitle = `${service.pageSeoTitle ?? service.seoTitle ?? service.title} in Dubai`;

  return {
    title: pageTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.name}`,
      description: service.metaDescription,
      url,
      images: [{ url: service.heroImage }],
    },
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(service);
  // Painting is piloting a new page style (split hero + showcase sub-services).
  const useSplitStyle = service.slug === "painting";
  const processLabel = service.shortTitle.replace(/ (Works|Services)$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.legalName,
      telephone: siteConfig.phoneDisplay,
    },
    areaServed: { "@type": "City", name: "Dubai" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {useSplitStyle ? <ServiceHeroSplit service={service} /> : <ServiceHero service={service} />}
      <ContentByline />
      <ServiceOverview service={service} />
      {useSplitStyle ? (
        <ServiceSubServicesShowcase shortTitle={service.shortTitle} subServices={service.subServices} />
      ) : (
        <ServiceSubServices shortTitle={service.shortTitle} subServices={service.subServices} />
      )}
      <ServiceBenefits service={service} />
      <ServiceApproach service={service} />
      {useSplitStyle ? (
        <ServiceProcess
          service={service}
          eyebrow="Process"
          title={`A Simple, Professional ${processLabel} Process`}
        />
      ) : (
        <ServiceProcess service={service} />
      )}
      <ServiceSeoContent service={service} />
      {service.guide && <ServiceGuide guide={service.guide} />}
      {service.infographic && <ServiceInfographic infographic={service.infographic} />}
      <RelatedServices services={related} />
      <ServiceFAQ service={service} />
      <ServiceAreas slug={service.slug} shortTitle={service.shortTitle} />
      <ServiceGallery images={getServiceGalleryImages(service)} shortTitle={service.shortTitle} />
      <ServiceCTA service={service} />
      <QuoteSection />
    </>
  );
}
