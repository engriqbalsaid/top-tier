import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ChevronRight } from "lucide-react";
import { services, getServiceBySlug, getRelatedServices, getServiceGalleryImages } from "@/lib/services-data";
import { getAreasForService, getAreaBySlug, formatAreaWithCity } from "@/lib/dubai-areas";
import { isServiceOfferedInArea } from "@/lib/service-area-rules";
import { getAreaGuide, getAreaIntroParagraphs } from "@/lib/area-content";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { ContentByline } from "@/components/trust/ContentByline";
import { IconBox } from "@/components/ui/IconBox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { QuoteSection } from "@/components/home/QuoteSection";

export function generateStaticParams() {
  return services.flatMap((service) =>
    getAreasForService(service.slug).map((area) => ({ slug: service.slug, area: area.slug }))
  );
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]/[area]">
): Promise<Metadata> {
  const { slug, area: areaSlug } = await props.params;
  const service = getServiceBySlug(slug);
  const area = getAreaBySlug(areaSlug);
  if (!service || !area || !isServiceOfferedInArea(service.slug, area.slug)) return {};

  const serviceName = service.seoTitle ?? service.title;
  // Keep titles within ~60 characters once " | Top Tier" is appended: for long
  // area names drop ", Dubai" or use the short alias people search for (JBR, JLT, JVC).
  const shortArea = area.alias ?? area.shortName ?? area.name;
  const titleNames = service.areaSeoTitle ? [serviceName, service.areaSeoTitle] : [serviceName];
  const titleOptions = titleNames.flatMap((name) => [
    `${name} in ${formatAreaWithCity(area)}`,
    `${name} in ${area.name}`,
    `${name} in ${shortArea}, Dubai`,
    `${name} in ${shortArea}`,
  ]);
  const title =
    titleOptions.find((option) => option.length <= 49) ??
    titleOptions.reduce((shortest, option) => (option.length < shortest.length ? option : shortest));
  const descriptionBase = `${serviceName} in ${area.name}: ${service.tagline.toLowerCase()}.`;
  const description = [
    `${descriptionBase} Licensed technicians, free quotes and fast scheduling.`,
    `${descriptionBase} Free quotes and fast scheduling.`,
    descriptionBase,
  ].find((option) => option.length <= 155) ?? descriptionBase;
  const url = `${siteConfig.url}/services/${service.slug}/${area.slug}`;
  const areaHeroImage = images.areas[area.slug] ?? service.heroImage;

  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}/${area.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      images: [{ url: areaHeroImage }],
    },
  };
}

export default async function ServiceAreaPage(props: PageProps<"/services/[slug]/[area]">) {
  const { slug, area: areaSlug } = await props.params;
  const service = getServiceBySlug(slug);
  const area = getAreaBySlug(areaSlug);
  if (!service || !area || !isServiceOfferedInArea(service.slug, area.slug)) notFound();

  const otherAreas = getAreasForService(service.slug).filter((a) => a.slug !== area.slug);
  const introParagraphs = getAreaIntroParagraphs(service, area);
  const areaGuide = getAreaGuide(service.slug, area.slug);
  const relatedServices = getRelatedServices(service).filter((related) =>
    isServiceOfferedInArea(related.slug, area.slug)
  );
  const areaHeroImage = images.areas[area.slug] ?? service.heroImage;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in ${area.name}`,
    description: service.metaDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.legalName,
      telephone: siteConfig.phoneDisplay,
    },
    areaServed: { "@type": "Place", name: formatAreaWithCity(area) },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="relative overflow-hidden bg-ink-950">
        <Image
          src={areaHeroImage}
          alt={`${service.title} in ${formatAreaWithCity(area)}`}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/55 to-ink-950/20" />

        <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Services", href: "/services" },
              { label: service.shortTitle, href: `/services/${service.slug}` },
              { label: area.name },
            ]}
          />
          <IconBox icon={service.icon} size="lg" tone="light" />
          <div className="flex flex-col gap-4">
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {service.title} in {formatAreaWithCity(area)}
            </h1>
            <p className="max-w-xl text-lg text-ink-200">
              {service.tagline} for villas, apartments and businesses in {area.name}.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink-300">{service.description}</p>
          </div>
          <HeroContactButtons serviceName={`${service.shortTitle} in ${area.name}`} />
        </Container>
      </section>

      <ContentByline />

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-6">
          {introParagraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-ink-600">
              {paragraph}
            </p>
          ))}
        </Container>
      </section>

      {areaGuide && (
        <section className="bg-surface py-16 sm:py-20">
          <Container className="mx-auto flex max-w-3xl flex-col gap-6">
            <SectionHeading align="left" eyebrow="Local Guide" title={areaGuide.title} compact />
            {areaGuide.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
          </Container>
        </section>
      )}

      <ServiceOverview service={service} />
      <ServiceBenefits service={service} areaName={area.name} />
      <ServiceProcess service={service} />
      <ServiceFAQ service={service} areaName={area.name} extraFaqs={areaGuide?.faqs} />

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            align="left"
            eyebrow="Coverage"
            title={`Other Dubai Areas We Provide ${service.shortTitle} In`}
          />
          <div className="flex flex-wrap gap-3">
            {otherAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/services/${service.slug}/${a.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
              >
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                {a.name}
              </Link>
            ))}
          </div>
          <Button href={`/services/${service.slug}`} variant="outline" icon={ChevronRight} className="w-fit">
            View Full {service.shortTitle} Details
          </Button>
        </Container>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <Container className="flex flex-col gap-8">
            <SectionHeading
              align="left"
              eyebrow="Also in This Area"
              title={`Other Services We Provide in ${area.name}`}
            />
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}/${area.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <related.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {related.shortTitle} in {area.name}
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <ServiceGallery images={getServiceGalleryImages(service)} shortTitle={service.shortTitle} />
      <ServiceCTA service={service} />
      <QuoteSection />
    </>
  );
}
