import type { Metadata } from "next";
import { seoH1 } from "@/i18n/seo-overrides";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Building2, CheckCircle2, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Testimonials } from "@/components/home/Testimonials";
import { areaHubPromises, areaHubSteps, areaHubs, getAreaHub } from "@/lib/area-hubs";
import { areaPages, getAreaPage } from "@/lib/area-pages";
import { areaHeroImage } from "@/lib/area-page-links";
import { AreaPageView } from "@/components/areas/AreaPageView";
import { imageAlts, images } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, organizationRef, speakableWebPage } from "@/lib/schema";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata, notFoundMetadata } from "@/i18n/metadata";
import { localize, translate } from "@/i18n/translate";

// Two kinds of page share /areas/<slug>:
// - area pages, one per Dubai area (src/lib/area-pages.ts), rendered by AreaPageView;
// - area hubs, every service in one community or one trade on the Palm (src/lib/area-hubs.ts).

// Default photo beside the "How it works" steps (licensed stock, alt text in images.ts);
// a hub can set its own stepsImage.
const defaultStepsImage = images.services["apartment-maintenance"];

const heroImages: Record<string, string> = {
  "downtown-dubai-maintenance-services": images.areas["downtown-dubai"],
  "meydan-maintenance-services": images.services["villa-maintenance"],
  "painting-services-palm-jumeirah": images.areas["palm-jumeirah"],
};

export function generateStaticParams() {
  return [...areaHubs.map((hub) => ({ slug: hub.slug })), ...areaPages.map((page) => ({ slug: page.slug }))];
}

export async function generateMetadata(props: PageProps<"/[lang]/areas/[slug]">): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};
  const areaPage = getAreaPage(slug);
  if (areaPage) {
    const page = localize(lang, areaPage);
    const base = buildMetadata({ locale: lang, path: `/areas/${slug}`, title: page.metaTitle, description: page.metaDescription, image: areaHeroImage(slug) });
    return { ...base, openGraph: { ...base.openGraph, title: `${String(base.title)} | ${translate(lang, siteConfig.name)}` } };
  }
  const found = getAreaHub(slug);
  if (!found) return notFoundMetadata;
  const hub = localize(lang, found);
  const base = buildMetadata({
    locale: lang,
    path: `/areas/${hub.slug}`,
    title: hub.metaTitle,
    description: hub.metaDescription,
    image: heroImages[found.slug],
  });
  return { ...base, openGraph: { ...base.openGraph, title: `${String(base.title)} | ${translate(lang, siteConfig.name)}` } };
}

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold whitespace-nowrap transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]";

export default async function AreaHubPage(props: PageProps<"/[lang]/areas/[slug]">) {
  const { slug } = await props.params;
  const areaPage = getAreaPage(slug);
  if (areaPage) return <AreaPageView page={areaPage} />;
  const { locale, t, localize: loc } = await getLocalized();
  const found = getAreaHub(slug);
  if (!found) notFound();
  const localizedHub = loc(found);
  const hub = { ...localizedHub, h1: seoH1(locale, `/areas/${found.slug}`, localizedHub.h1) };
  const heroImage = heroImages[found.slug];
  const stepsImage = found.stepsImage ?? defaultStepsImage;
  const contractLink = hub.contractLink ?? { href: "/maintenance-contracts", label: t("See our maintenance contracts") };
  const pageUrl = `${siteConfig.url}${localizePath(`/areas/${found.slug}`, locale)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: hub.h1,
      serviceType: hub.serviceType ?? t("Property maintenance and technical services"),
      description: hub.metaDescription,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      url: pageUrl,
      ...(heroImage && { image: absoluteUrl(heroImage) }),
      provider: organizationRef(locale),
      areaServed: [hub.name, ...hub.communities, ...(hub.buildings?.names ?? [])].map((name) => ({ "@type": "Place", name })),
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

  const promises = loc(areaHubPromises);
  const steps = loc(areaHubSteps);
  const whatsapp = (
    <a
      href={siteConfig.whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonBase} w-fit bg-[#25D366] text-white shadow-card hover:bg-[#1fbd5a] focus-visible:outline-[#25D366]`}
    >
      <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
      {t("WhatsApp Us")}
    </a>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...schema, speakableWebPage(pageUrl, hub.h1, locale, `${pageUrl}#service`)]) }} />

      <section className="relative overflow-hidden bg-ink-950">
        {heroImage && (
          <Image src={heroImage} alt={hub.h1} fill priority fetchPriority="high" sizes="100vw" className="object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/65 to-ink-950/30 rtl:bg-gradient-to-l" />
        <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
          <Breadcrumbs tone="dark" items={[{ label: t("Areas We Cover"), href: "/areas" }, { label: hub.h1 }]} />
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{hub.h1}</h1>
          <p data-speakable="" className="max-w-2xl text-lg leading-relaxed text-ink-200">
            {hub.intro}
          </p>
          {whatsapp}
        </Container>
      </section>

      {/* Three promises, as an icon strip under the hero */}
      <section className="border-b border-ink-100 bg-white">
        <Container className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-3">
          {promises.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-ink-900">{item.title}</p>
                <p className="text-sm text-ink-600">{item.text}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* What is different about maintenance in this area */}
      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{hub.propertyHeading}</h2>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">{hub.propertyIntro}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {hub.highlights.map((item) => (
              <div key={item.title} className="flex flex-col gap-3 rounded-2xl border border-ink-100 bg-surface p-4 sm:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-white">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-ink-900 sm:text-lg">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services: icon, photo, one line and bullet points per box */}
      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("Our Services")} title={hub.servicesHeading} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hub.services.map((service) => (
              <article key={service.heading} className="flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={service.image}
                    alt={imageAlts[service.image] ? t(imageAlts[service.image]) : service.heading}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                    quality={70}
                    className="object-cover"
                  />
                  <span className="absolute bottom-0 start-6 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-xl bg-primary text-white shadow-card">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 pt-9">
                  <h3 className="text-xl font-extrabold text-ink-900">{service.heading}</h3>
                  <p className="text-sm leading-relaxed text-ink-600">{service.summary}</p>
                  <p className="flex items-start gap-1.5 text-xs font-medium text-ink-500">
                    <MapPin className="mt-px h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    {t("Serving {places}", { places: service.places.join(t(", ")) })}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-ink-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href} className="mt-auto inline-flex w-fit items-center gap-1 pt-2 text-sm font-semibold text-primary hover:underline">
                    {t("{service} in Dubai", { service: service.linkText })}
                    <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works: photo + numbered steps */}
      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card">
            <Image
              src={stepsImage}
              alt={imageAlts[stepsImage] ? t(imageAlts[stepsImage]) : hub.h1}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <SectionHeading align="left" eyebrow={t("How It Works")} title={t("Four Simple Steps")} compact />
            <ol className="flex flex-col gap-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-surface p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-extrabold text-white">
                    {index + 1}
                  </span>
                  <div className="flex flex-1 flex-col gap-1">
                    <p className="flex items-center gap-2 font-bold text-ink-900">
                      <step.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      {step.title}
                    </p>
                    <p className="text-sm text-ink-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Contract box and areas covered, side by side */}
      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl bg-ink-950 p-8 text-white">
            <h2 className="text-2xl font-extrabold tracking-tight">{hub.contractHeading}</h2>
            <p className="text-ink-200">{hub.contractBody}</p>
            <ul className="flex flex-col gap-3">
              {hub.contractPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href={contractLink.href} className="mt-2 inline-flex w-fit items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {contractLink.label}
              <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-ink-100 bg-white p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{hub.coverHeading}</h2>
            <p className="text-ink-600">{hub.coverIntro}</p>
            <ul className="flex flex-wrap gap-3">
              {hub.communities.map((community) => (
                <li key={community} className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-surface px-4 py-2 text-sm font-medium text-ink-800">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {community}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {hub.buildings && (
        <section className="pt-16 sm:pt-20">
          <Container className="flex flex-col gap-6">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{hub.buildings.heading}</h2>
              <p className="text-base text-ink-600 sm:text-lg">{hub.buildings.intro}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {hub.buildings.names.map((name) => (
                <li key={name} className="flex items-center gap-2 rounded-xl border border-ink-100 bg-surface px-4 py-3 text-sm font-semibold text-ink-800">
                  <Building2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-8">
          <SectionHeading eyebrow={t("FAQ")} title={t("Frequently Asked Questions")} />
          <Accordion items={hub.faqs} />
        </Container>
      </section>

      {/* Closing banner over a photo */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-ink-950">
            {heroImage && <Image src={heroImage} alt={imageAlts[heroImage] ? t(imageAlts[heroImage]) : hub.h1} fill sizes="100vw" className="object-cover opacity-40" />}
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/70 to-transparent rtl:bg-gradient-to-l" />
            <div className="relative flex max-w-xl flex-col gap-5 p-8 sm:p-12">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{hub.ctaHeading}</h2>
              <p className="text-lg text-ink-200">{hub.ctaBody}</p>
              {whatsapp}
              <Link href={hub.otherArea.href} className="inline-flex w-fit items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {hub.otherArea.label}
                <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials limit={6} topic={found.slug.includes("painting") ? "painting" : undefined} />
      <QuoteSection />
    </>
  );
}
