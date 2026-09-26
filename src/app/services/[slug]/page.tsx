import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getServiceBySlug, getRelatedServices } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceSubServices } from "@/components/services/ServiceSubServices";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { PaintingBeforeAfter } from "@/components/services/PaintingBeforeAfter";
import { ServiceApproach } from "@/components/services/ServiceApproach";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceAreas } from "@/components/services/ServiceAreas";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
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

  return {
    title: `${service.title} in Dubai`,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} in Dubai | ${siteConfig.name}`,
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
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceSubServices shortTitle={service.shortTitle} subServices={service.subServices} />
      {service.slug === "painting" && <PaintingBeforeAfter />}
      <ServiceBenefits service={service} />
      <ServiceApproach service={service} />
      <ServiceProcess service={service} />
      <RelatedServices services={related} />
      <ServiceFAQ service={service} />
      <ServiceAreas shortTitle={service.shortTitle} />
      <EmergencyCTA />
      <QuoteSection />
    </>
  );
}
