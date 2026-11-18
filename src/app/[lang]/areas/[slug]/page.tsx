import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { QuoteSection } from "@/components/home/QuoteSection";
import { areaHubs, getAreaHub } from "@/lib/area-hubs";
import { imageAlts, images } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, organizationRef } from "@/lib/schema";
import { renderRichText } from "@/lib/rich-text";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { localize, translate } from "@/i18n/translate";

// Area hub pages: every service we offer in one community, linking out to the
// service pages (see src/lib/area-hubs.ts).

const heroImages: Record<string, string> = {
  "downtown-dubai-maintenance-services": images.areas["downtown-dubai"],
  "meydan-maintenance-services": images.services["villa-maintenance"],
};

export function generateStaticParams() {
  return areaHubs.map((hub) => ({ slug: hub.slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/areas/[slug]">): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};
  const found = getAreaHub(slug);
  if (!found) return {};
  const hub = localize(lang, found);
  const base = buildMetadata({
    locale: lang,
    path: `/areas/${hub.slug}`,
    title: hub.metaTitle,
    description: hub.metaDescription,
    image: heroImages[found.slug],
  });
  return { ...base, openGraph: { ...base.openGraph, title: `${hub.metaTitle} | ${translate(lang, siteConfig.name)}` } };
}

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold whitespace-nowrap transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]";

export default async function AreaHubPage(props: PageProps<"/[lang]/areas/[slug]">) {
  const { slug } = await props.params;
  const { locale, t, localize: loc } = await getLocalized();
  const found = getAreaHub(slug);
  if (!found) notFound();
  const hub = loc(found);
  const heroImage = heroImages[found.slug];
  const pageUrl = `${siteConfig.url}${localizePath(`/areas/${found.slug}`, locale)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: hub.h1,
      serviceType: t("Property maintenance and technical services"),
      description: hub.metaDescription,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      url: pageUrl,
      ...(heroImage && { image: absoluteUrl(heroImage) }),
      provider: organizationRef(locale),
      areaServed: [hub.name, ...hub.communities].map((name) => ({ "@type": "Place", name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: hub.h1,
        itemListElement: hub.services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.heading, url: `${siteConfig.url}${localizePath(service.href, locale)}` },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: hub.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1") },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-ink-950">
        {heroImage && (
          <Image src={heroImage} alt={hub.h1} fill priority fetchPriority="high" sizes="100vw" className="object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/65 to-ink-950/30 rtl:bg-gradient-to-l" />
        <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
          <Breadcrumbs tone="dark" items={[{ label: hub.h1 }]} />
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{hub.h1}</h1>
          <div className="flex max-w-3xl flex-col gap-4">
            {hub.intro.map((paragraph, index) => (
              <p key={index} data-speakable={index === 0 ? "" : undefined} className="text-lg leading-relaxed text-ink-200 [&_a]:text-white [&_a]:underline">
                {renderRichText(paragraph)}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.phoneHref} className={`${buttonBase} bg-primary text-primary-foreground shadow-card hover:bg-red-700 focus-visible:outline-primary`}>
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              {t("Call")}{" "}
              <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} bg-[#25D366] text-white shadow-card hover:bg-[#1fbd5a] focus-visible:outline-[#25D366]`}
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              {t("WhatsApp Us")}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{hub.propertyHeading}</h2>
          {hub.propertyBody.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-ink-600 sm:text-lg">
              {renderRichText(paragraph)}
            </p>
          ))}
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {hub.services.map((service) => (
            <article key={service.heading} className="flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={service.image}
                  alt={imageAlts[service.image] ? t(imageAlts[service.image]) : service.heading}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  quality={70}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h2 className="text-xl font-extrabold text-ink-900 sm:text-2xl">{service.heading}</h2>
                <p className="text-base leading-relaxed text-ink-600">{renderRichText(service.body)}</p>
                <Link href={service.href} className="mt-auto inline-flex w-fit items-center gap-1 font-semibold text-primary hover:underline">
                  {t("{service} in Dubai", { service: service.linkText })}
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{hub.contractHeading}</h2>
          <p className="text-base leading-relaxed text-ink-600 sm:text-lg">{hub.contractBody}</p>
          <Link href="/maintenance-contracts" className="inline-flex w-fit items-center gap-1 font-semibold text-primary hover:underline">
            {t("See our maintenance contracts")}
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{hub.coverHeading}</h2>
          <p className="text-base leading-relaxed text-ink-600 sm:text-lg">{hub.coverIntro}</p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {hub.communities.map((community) => (
              <li key={community} className="flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-4 py-3 font-medium text-ink-800">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {community}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-8">
          <SectionHeading eyebrow={t("FAQ")} title={t("Frequently Asked Questions")} />
          <Accordion items={hub.faqs} />
        </Container>
      </section>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col items-start gap-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{hub.ctaHeading}</h2>
          <p className="text-lg text-ink-200">{hub.ctaBody}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.phoneHref} className={`${buttonBase} bg-primary text-primary-foreground hover:bg-red-700 focus-visible:outline-primary`}>
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              {t("Call")}{" "}
              <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} bg-[#25D366] text-white hover:bg-[#1fbd5a] focus-visible:outline-[#25D366]`}
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              {t("WhatsApp Us")}
            </a>
          </div>
          <Link href={hub.otherArea.href} className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {hub.otherArea.label}
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
