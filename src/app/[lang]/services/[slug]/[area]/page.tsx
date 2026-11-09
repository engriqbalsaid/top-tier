import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "@/i18n/link";
import { MapPin, ChevronRight } from "lucide-react";
import { services, getServiceContentImages, getServiceBySlug, getRelatedServices, getServiceGalleryImages } from "@/lib/services-data";
import { getAreasForService, getAreaBySlug, formatAreaWithCity } from "@/lib/dubai-areas";
import { isServiceOfferedInArea } from "@/lib/service-area-rules";
import { getAreaGuide, getAreaIntroParagraphs, pickForArea } from "@/lib/area-content";
import { subServicePages, getSubServicePage } from "@/lib/sub-service-pages";
import { SubServicePageView } from "@/components/services/SubServicePageView";
import { siteConfig } from "@/lib/site-config";
import { images, areaImageScenes } from "@/lib/images";
import { areaPhotos } from "@/lib/area-photos";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { IconBox } from "@/components/ui/IconBox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentFigure } from "@/components/services/ContentFigure";
import { AreaPhotos } from "@/components/services/AreaPhotos";
import { AreaServiceFocus } from "@/components/services/AreaServiceFocus";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { QuoteSection } from "@/components/home/QuoteSection";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { localize, translate } from "@/i18n/translate";
import { stripRichText, renderRichText } from "@/lib/rich-text";

export function generateStaticParams() {
  return [
    ...services.flatMap((service) =>
      getAreasForService(service.slug).map((area) => ({ slug: service.slug, area: area.slug }))
    ),
    // Sub-service pages share this segment: /services/<service>/<sub-service>.
    ...subServicePages.map((page) => ({ slug: page.parent, area: page.slug })),
  ];
}

export async function generateMetadata(
  props: PageProps<"/[lang]/services/[slug]/[area]">
): Promise<Metadata> {
  const { lang, slug, area: areaSlug } = await props.params;
  if (!isLocale(lang)) return {};
  const subPage = getSubServicePage(slug, areaSlug);
  if (subPage) {
    const localized = localize(lang, subPage);
    const subName = localized.seoTitle ?? localized.title;
    const brandedLength = ` | ${translate(lang, siteConfig.shortName)}`.length;
    let pageTitle = translate(lang, "{service} in Dubai", { service: subName });
    // Very short names ("تنظيف الكنب في دبي") read as thin titles, so add "Services".
    if (pageTitle.length + brandedLength < 30) {
      pageTitle = translate(lang, "{service} Services in Dubai", { service: subName });
    }
    const subBase = buildMetadata({
      locale: lang,
      path: `/services/${subPage.parent}/${subPage.slug}`,
      title: pageTitle,
      description: stripRichText(localized.metaDescription),
      image: subPage.image,
    });
    return { ...subBase, openGraph: { ...subBase.openGraph, title: `${pageTitle} | ${translate(lang, siteConfig.name)}` } };
  }
  const foundService = getServiceBySlug(slug);
  const foundArea = getAreaBySlug(areaSlug);
  if (!foundService || !foundArea || !isServiceOfferedInArea(foundService.slug, foundArea.slug)) return {};
  const service = localize(lang, foundService);
  const area = localize(lang, foundArea);
  const t = (text: string, params?: Record<string, string | number>) => translate(lang, text, params);

  const serviceName = service.seoTitle ?? service.title;
  // Area pages target "[service] [area]" searches, so the title names the area
  // without ", Dubai" and leaves "[service] in Dubai" to the main service page.
  // Keep titles within ~60 characters once " | Top Tier" is appended: for long
  // area names use the short alias people search for (JBR, JLT, JVC).
  const shortArea = area.alias ?? area.shortName ?? area.name;
  // shortTitle is the last resort for long names ("Commercial Property Maintenance
  // in International City" runs past 60 characters with the brand appended).
  const titleNames = [serviceName, ...(service.areaSeoTitle ? [service.areaSeoTitle] : []), service.shortTitle];
  // A bracketed gloss like "(هاندي مان)" is the first thing to go when a title runs long.
  const withoutBrackets = (text: string) => text.replace(/\s*\([^)]*\)/g, "");
  const titleOptions = titleNames
    .flatMap((name) => [
      t("{service} in {area}", { service: name, area: area.name }),
      t("{service} in {area}", { service: name, area: shortArea }),
    ])
    .flatMap((option) => (withoutBrackets(option) !== option ? [option, withoutBrackets(option)] : [option]));
  const title =
    titleOptions.find((option) => option.length <= 49) ??
    titleOptions.reduce((shortest, option) => (option.length < shortest.length ? option : shortest));
  const descriptionBase = t("{service} in {area}: {tagline}.", {
    service: serviceName,
    area: area.name,
    tagline: lang === "en" ? service.tagline.toLowerCase() : service.tagline,
  });
  const handWritten = getAreaGuide(foundService.slug, foundArea.slug)?.metaDescription;
  const description = handWritten ? t(handWritten) : [
    `${descriptionBase} ${t("Licensed technicians, free quotes and fast scheduling.")}`,
    `${descriptionBase} ${t("Free quotes and fast scheduling.")}`,
    descriptionBase,
  ].find((option) => option.length <= 155) ?? descriptionBase;
  const areaHeroImage = areaPhotos[area.slug]?.[0].src ?? images.areas[area.slug] ?? service.heroImage;

  const base = buildMetadata({
    locale: lang,
    path: `/services/${service.slug}/${area.slug}`,
    title,
    description,
    image: areaHeroImage,
  });
  return { ...base, openGraph: { ...base.openGraph, title: `${title} | ${t(siteConfig.name)}` } };
}

export default async function ServiceAreaPage(props: PageProps<"/[lang]/services/[slug]/[area]">) {
  const { slug, area: areaSlug } = await props.params;
  const { locale, t, localize: loc } = await getLocalized();
  const subPage = getSubServicePage(slug, areaSlug);
  const subParent = subPage && getServiceBySlug(subPage.parent);
  if (subPage && subParent) return <SubServicePageView page={subPage} parent={subParent} />;
  const foundService = getServiceBySlug(slug);
  const foundArea = getAreaBySlug(areaSlug);
  if (!foundService || !foundArea || !isServiceOfferedInArea(foundService.slug, foundArea.slug)) notFound();
  const service = loc(foundService);
  const area = loc(foundArea);
  const cityComma = t(", Dubai");
  const areaWithCity = formatAreaWithCity(area, cityComma);

  const otherAreas = getAreasForService(foundService.slug)
    .filter((a) => a.slug !== foundArea.slug)
    .map((a) => loc(a));
  const introParagraphs = getAreaIntroParagraphs(service, area, t);
  const foundGuide = getAreaGuide(foundService.slug, foundArea.slug);
  const areaGuide = foundGuide ? loc(foundGuide) : undefined;
  const relatedServices = getRelatedServices(foundService)
    .filter((related) => isServiceOfferedInArea(related.slug, foundArea.slug))
    .map((related) => loc(related));
  const areaHeroImage = images.areas[area.slug] ?? service.heroImage;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t("{service} in {area}", { service: service.title, area: area.name }),
    description: service.metaDescription,
    inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
    url: `${siteConfig.url}${localizePath(`/services/${service.slug}/${area.slug}`, locale)}`,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
      "@type": "HomeAndConstructionBusiness",
      name: t(siteConfig.legalName),
      telephone: siteConfig.phoneDisplay,
    },
    areaServed: { "@type": "Place", name: areaWithCity },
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
          alt={
            areaImageScenes[areaHeroImage]
              ? t("{service} in {area}: {scene}", {
                  service: service.title,
                  area: areaWithCity,
                  scene: t(areaImageScenes[areaHeroImage]),
                })
              : t("{service} in {area}", { service: service.title, area: areaWithCity })
          }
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
              { label: t("Services"), href: "/services" },
              { label: service.shortTitle, href: `/services/${service.slug}` },
              { label: area.name },
            ]}
          />
          <IconBox icon={service.icon} size="lg" tone="light" />
          <div className="flex flex-col gap-4">
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {t("{service} in {area}", { service: service.title, area: area.name })}
            </h1>
            <p className="max-w-xl text-lg text-ink-200">
              {t("{tagline} for villas, apartments and businesses in {area}.", { tagline: service.tagline, area: area.name })}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink-300">{service.description}</p>
          </div>
          <HeroContactButtons />
          {/* Link the main service page with its own title, so Google treats it as the page for "[service] in Dubai". */}
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            {t("{service} in Dubai", { service: service.pageSeoTitle ?? service.seoTitle ?? service.title })}
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Container>
      </section>


      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div className="flex flex-col gap-6">
            {introParagraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
          </div>
          <ContentFigure
            src={getServiceContentImages(foundService)[0]}
            fallbackAlt={t("{service} in {area}", { service: service.title, area: areaWithCity })}
          />
        </Container>
      </section>

      <AreaPhotos areaSlug={area.slug} areaName={area.name} />

      {areaGuide && (
        <section className="bg-surface py-16 sm:py-20">
          <Container className="mx-auto flex max-w-3xl flex-col gap-6">
            <SectionHeading align="left" eyebrow={t("Local Guide")} title={areaGuide.title} compact />
            {areaGuide.quickAnswer && (
              <p
                data-speakable
                className="rounded-2xl border border-primary/20 bg-white p-5 text-base font-medium leading-relaxed text-ink-800 shadow-card"
              >
                {areaGuide.quickAnswer}
              </p>
            )}
            {areaGuide.paragraphs.map((paragraph, index) => (
              <Fragment key={index}>
                <p className="text-base leading-relaxed text-ink-600">{renderRichText(paragraph)}</p>
                {areaGuide.figures
                  ?.filter((figure) => figure.after === index)
                  .map((figure) => (
                    <div key={figure.src} className="flex flex-col gap-2">
                      <ContentFigure src={figure.src} fallbackAlt={figure.alt} className="aspect-[16/9]!" />
                      {figure.caption && <p className="text-sm text-ink-500">{figure.caption}</p>}
                    </div>
                  ))}
              </Fragment>
            ))}
          </Container>
        </section>
      )}

      <AreaServiceFocus service={service} area={area} />
      <ServiceFAQ
        service={{ ...service, faqs: pickForArea(service.faqs, 4, service, area) }}
        areaName={area.name}
        extraFaqs={areaGuide?.faqs}
      />

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            align="left"
            eyebrow={t("Coverage")}
            title={t("Other Dubai Areas We Provide {service} In", { service: service.shortTitle })}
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
          <Button href={`/services/${service.slug}`} variant="outline" icon={ChevronRight} className="w-fit max-w-full whitespace-normal! text-start">
            {t("{service} in Dubai", { service: service.pageSeoTitle ?? service.seoTitle ?? service.title })}
          </Button>
        </Container>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <Container className="flex flex-col gap-8">
            <SectionHeading
              align="left"
              eyebrow={t("Also in This Area")}
              title={t("Other Services We Provide in {area}", { area: area.name })}
            />
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}/${area.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <related.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {t("{service} in {area}", { service: related.shortTitle, area: area.name })}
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
