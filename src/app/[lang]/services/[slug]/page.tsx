import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getServiceBySlug, getRelatedServices, getServiceGalleryImages } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, organizationRef, speakableWebPage } from "@/lib/schema";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceHeroSplit } from "@/components/services/ServiceHeroSplit";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { getSubServiceHref } from "@/lib/sub-service-pages";
import { ServiceSubServices } from "@/components/services/ServiceSubServices";
import { ServiceSubServicesShowcase } from "@/components/services/ServiceSubServicesShowcase";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceApproach } from "@/components/services/ServiceApproach";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceBrands } from "@/components/services/ServiceBrands";
import { ServiceGuide } from "@/components/services/ServiceGuide";
import { ServiceInfographic } from "@/components/services/ServiceInfographic";
import { ServiceExtraSections } from "@/components/services/ServiceExtraSections";
import { ServiceSeoContent } from "@/components/services/ServiceSeoContent";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { ServiceVideos } from "@/components/services/ServiceVideos";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceAreas } from "@/components/services/ServiceAreas";
import { ServiceGuides } from "@/components/services/ServiceGuides";
import { getGuidesForService } from "@/lib/service-guides";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Testimonials } from "@/components/home/Testimonials";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata, notFoundMetadata } from "@/i18n/metadata";
import { localize, translate } from "@/i18n/translate";
import { dubaiCity } from "@/lib/schema";
import { withContentOverride } from "@/i18n/seo-overrides";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

// Hourly, so links to scheduled blog articles appear on the article's publish date.
export const revalidate = 3600;

export async function generateMetadata(props: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};
  const found = getServiceBySlug(slug);
  if (!found) return notFoundMetadata;
  const service = localize(lang, found);

  const pageTitle =
    service.metaTitle ??
    translate(lang, "{service} in Dubai", {
      service: service.pageSeoTitle ?? service.seoTitle ?? service.title,
    });
  const base = buildMetadata({
    locale: lang,
    path: `/services/${service.slug}`,
    title: pageTitle,
    description: service.metaDescription,
    image: service.heroImage,
  });
  return {
    ...base,
    openGraph: { ...base.openGraph, title: `${String(base.title)} | ${translate(lang, siteConfig.name)}` },
  };
}

export default async function ServicePage(props: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await props.params;
  const { locale, t, localize: loc } = await getLocalized();
  const found = getServiceBySlug(slug);
  if (!found) notFound();
  // An approved body-copy change from the SEO dashboard (intro, extra sections, FAQs), if any.
  const service = withContentOverride(locale, `/services/${found.slug}`, loc(found));

  const related = getRelatedServices(found).map((item) => loc(item));
  const guides = loc(getGuidesForService(found.slug));
  // Painting is piloting a new page style (split hero + showcase sub-services).
  const useSplitStyle = service.slug === "painting";
  // Linked from the English titles so the lookup works in both languages.
  const subServiceHrefs = found.subServices.map((sub) => getSubServiceHref(found.slug, sub.title));
  const processLabel = service.shortTitle.replace(/ (Works|Services)$/, "");

  const pageUrl = `${siteConfig.url}${localizePath(`/services/${service.slug}`, locale)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
    url: pageUrl,
    image: absoluteUrl(service.heroImage),
    provider: organizationRef(locale),
    areaServed: dubaiCity(t),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, speakableWebPage(pageUrl, service.title, locale, `${pageUrl}#service`)]) }}
      />
      {useSplitStyle ? <ServiceHeroSplit service={service} /> : <ServiceHero service={service} />}
      <ServiceOverview service={service} intro={service.introOverride} />
      {useSplitStyle ? (
        <ServiceSubServicesShowcase shortTitle={service.shortTitle} subServices={service.subServices} hrefs={subServiceHrefs} />
      ) : (
        <ServiceSubServices shortTitle={service.shortTitle} subServices={service.subServices} hrefs={subServiceHrefs} />
      )}
      <ServiceBenefits service={service} />
      <ServiceApproach service={service} />
      {useSplitStyle ? (
        <ServiceProcess
          service={service}
          eyebrow={t("Process")}
          title={t("A Simple, Professional {service} Process", { service: processLabel })}
        />
      ) : (
        <ServiceProcess service={service} />
      )}
      <ServiceBrands slug={service.slug} />
      <ServiceSeoContent service={service} />
      {service.extraSections && <ServiceExtraSections sections={service.extraSections} />}
      {service.sectionsOverride && (
        <ServiceExtraSections sections={service.sectionsOverride.map((section) => ({ title: section.heading, paragraphs: section.paragraphs }))} />
      )}
      {service.guide && <ServiceGuide guide={service.guide} />}
      {service.infographic && <ServiceInfographic infographic={service.infographic} />}
      <ServiceVideos slug={service.slug} />
      <ServiceGuides guides={guides} shortTitle={service.shortTitle} />
      <RelatedServices services={related} />
      <Testimonials limit={6} />
      <ServiceFAQ service={service} />
      <ServiceAreas slug={service.slug} shortTitle={service.shortTitle} />
      <ServiceGallery images={getServiceGalleryImages(service)} shortTitle={service.shortTitle} />
      <ServiceCTA service={service} />
      <Testimonials limit={6} topic={service.slug.includes("painting") ? "painting" : undefined} />
      <QuoteSection />
    </>
  );
}
