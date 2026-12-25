import Image from "next/image";
import { seoH1 } from "@/i18n/seo-overrides";
import { ChevronRight, MapPin, MessageCircle } from "lucide-react";
import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { stripRichText } from "@/lib/rich-text";
import { AreaPhotos } from "@/components/services/AreaPhotos";
import { areaPhotos } from "@/lib/area-photos";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Testimonials } from "@/components/home/Testimonials";
import type { AreaPage } from "@/lib/area-pages";
import { areaServiceLinks, areaHeroImage, areaHeroAlt, type AreaServiceLink } from "@/lib/area-page-links";
import { getAreaBySlug } from "@/lib/dubai-areas";
import { images, imageAlts } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, dubaiCity, organizationRef, speakableWebPage } from "@/lib/schema";
import { getLocalized } from "@/i18n/server";
import { localizePath } from "@/i18n/config";

// One Dubai area (/areas/<area-slug>): short local paragraphs, the communities in
// it, and a link to each service we offer there with the area in the anchor text.
export async function AreaPageView({ page }: { page: AreaPage }) {
  const { locale, t, localize: loc } = await getLocalized();
  const area = getAreaBySlug(page.slug)!;
  const localized = loc(page);
  const content = { ...localized, h1: seoH1(locale, `/areas/${page.slug}`, localized.h1) };
  const areaName = t(area.name);
  const pageUrl = `${siteConfig.url}${localizePath(`/areas/${page.slug}`, locale)}`;
  const hero = areaHeroImage(page.slug);
  const heroAlt = areaHeroAlt(page.slug);
  // Service thumbnails: what the photo shows, or else the service name.
  const serviceAlt = (link: AreaServiceLink) =>
    imageAlts[link.service.image] ? t(imageAlts[link.service.image]) : t(link.label);
  // Second photo beside the paragraphs: the home type the area is known for.
  const sidePhoto = page.homes[0] === "villa" ? images.services["villa-maintenance"] : images.services["apartment-maintenance"];
  const links = areaServiceLinks(page);
  const localLinks = links.filter((link) => link.local);
  const dubaiLinks = links.filter((link) => !link.local);
  // Credited (Creative Commons) photo used as the hero: its credit goes in the hero.
  const heroCredit = areaPhotos[page.slug]?.[0];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: content.h1,
      serviceType: t("Property maintenance and technical services"),
      description: content.metaDescription,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      url: pageUrl,
      image: absoluteUrl(hero),
      provider: organizationRef(locale),
      areaServed: {
        "@type": "Place",
        name: `${areaName}${t(", Dubai")}`,
        containedInPlace: dubaiCity(t),
        containsPlace: content.places.map((name) => ({ "@type": "Place", name })),
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: content.h1,
        itemListElement: links.map((link) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: link.local ? t("{service} in {area}", { service: t(link.label), area: areaName }) : t(link.label),
            url: `${siteConfig.url}${localizePath(link.href, locale)}`,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: stripRichText(faq.answer) },
      })),
    },
  ];

  const whatsapp = (
    <a
      href={siteConfig.whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-12 w-fit items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 text-base font-semibold whitespace-nowrap text-white shadow-card transition-all duration-200 ease-out hover:bg-[#1fbd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] active:scale-[0.98]"
    >
      <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
      {t("WhatsApp Us")}
    </a>
  );

  const nearby = page.nearby.map((slug) => getAreaBySlug(slug)).filter((a) => a !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...schema, speakableWebPage(pageUrl, content.h1, locale, `${pageUrl}#service`)]) }} />

      <section className="relative overflow-hidden bg-ink-950">
        <Image src={hero} alt={heroAlt ? t(heroAlt) : content.h1} fill priority fetchPriority="high" sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/65 to-ink-950/30 rtl:bg-gradient-to-l" />
        <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
          <Breadcrumbs tone="dark" items={[{ label: t("Areas We Cover"), href: "/areas" }, { label: areaName }]} />
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{content.h1}</h1>
          <p data-speakable="" className="max-w-2xl text-lg leading-relaxed text-ink-200">
            {content.intro}
          </p>
          {whatsapp}
        </Container>
        {heroCredit && (
          <p className="absolute bottom-2 end-3 text-[11px] text-white/70">
            {t("Photo")}:{" "}
            <a href={heroCredit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {heroCredit.author}
            </a>
            , {t("licensed")}{" "}
            <a href={heroCredit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">
              {heroCredit.license}
            </a>
            , {t("via Wikimedia Commons")}
          </p>
        )}
      </section>

      {/* About the area: short paragraphs beside a photo */}
      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{content.aboutHeading}</h2>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ink-600 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card">
            <Image
              src={sidePhoto}
              alt={imageAlts[sidePhoto] ? t(imageAlts[sidePhoto]) : content.h1}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <AreaPhotos areaSlug={page.slug} areaName={areaName} skipFirst />

      {/* Services with their own page for this area first (the area in the link text),
          then the other services available here, labelled as the Dubai-wide pages they open. */}
      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-12">
          {localLinks.length > 0 && (
            <div className="flex flex-col gap-8">
              <SectionHeading
                eyebrow={t("Our Services")}
                title={t("Our Services in {area}", { area: areaName })}
                description={t("Each of these has its own page about the work in {area}.", { area: areaName })}
              />
              <ServiceLinkGrid links={localLinks} label={(link) => t("{service} in {area}", { service: t(link.label), area: areaName })} alt={serviceAlt} />
            </div>
          )}
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={localLinks.length > 0 ? t("More Services") : t("Our Services")}
              title={
                localLinks.length > 0
                  ? t("More Services Available in {area}", { area: areaName })
                  : t("Services Available in {area}", { area: areaName })
              }
              description={t("We cover {area} for these too. Each link opens the service's Dubai-wide page.", { area: areaName })}
            />
            <ServiceLinkGrid links={dubaiLinks} label={(link) => t("{service} in Dubai", { service: t(link.label) })} alt={serviceAlt} />
          </div>
        </Container>
      </section>

      {/* Communities, clusters or buildings within the area */}
      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{t("Where We Work in {area}", { area: areaName })}</h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {content.places.map((place) => (
              <li key={place} className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-surface px-4 py-2 text-sm font-medium text-ink-800">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {place}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-8">
          <SectionHeading eyebrow={t("FAQ")} title={t("Frequently Asked Questions")} />
          <Accordion items={content.faqs} />
        </Container>
      </section>

      {/* Closing banner, with links to the neighbouring areas */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-ink-950">
            <Image src={hero} alt={heroAlt ? t(heroAlt) : content.h1} fill sizes="100vw" className="object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/70 to-transparent rtl:bg-gradient-to-l" />
            <div className="relative flex max-w-xl flex-col gap-5 p-8 sm:p-12">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{t("Need a Technician in {area}?", { area: areaName })}</h2>
              <p className="text-lg text-ink-200">{t("Send us a photo of the job on WhatsApp and we'll arrange an inspection and a written quote.")}</p>
              {whatsapp}
              {nearby.length > 0 && (
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-200">
                  <span>{t("Nearby areas:")}</span>
                  {nearby.map((other) => (
                    <Link key={other.slug} href={`/areas/${other.slug}`} className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {t(other.name)}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Testimonials limit={6} />
      <QuoteSection />
    </>
  );
}

function ServiceLinkGrid({
  links,
  label,
  alt,
}: {
  links: AreaServiceLink[];
  label: (link: AreaServiceLink) => string;
  alt: (link: AreaServiceLink) => string;
}) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <li key={link.service.slug}>
          <Link
            href={link.href}
            className="group flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-3 shadow-card transition-all duration-200 hover:border-primary hover:shadow-card-hover"
          >
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-100">
              <Image src={link.service.image} alt={alt(link)} fill sizes="64px" quality={60} className="object-cover" />
            </span>
            <span className="flex-1 text-sm font-bold text-ink-900 group-hover:text-primary sm:text-base">{label(link)}</span>
            <ChevronRight className="h-4 w-4 shrink-0 text-primary rtl:rotate-180" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
