import Image from "next/image";
import { seoH1, withContentOverride } from "@/i18n/seo-overrides";
import { ServiceExtraSections } from "@/components/services/ServiceExtraSections";
import Link from "@/i18n/link";
import { ArrowRight, CheckCircle2, CircleAlert, Clock3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { ContentFigure } from "@/components/services/ContentFigure";
import { ServiceBrands } from "@/components/services/ServiceBrands";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Testimonials } from "@/components/home/Testimonials";
import { Button } from "@/components/ui/Button";
import { imageAlts } from "@/lib/images";
import { renderRichText, stripRichText } from "@/lib/rich-text";
import { getServiceBySlug } from "@/lib/services-data";
import { getSubServicePagesFor } from "@/lib/sub-service-pages";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, organizationRef, speakableWebPage } from "@/lib/schema";
import { getLocalized } from "@/i18n/server";
import { localizePath } from "@/i18n/config";
import type { Service, SubServicePage } from "@/types";
import { lowerKeepAcronyms } from "@/lib/text";
import { dubaiCity } from "@/lib/schema";
import { Testimonials } from "@/components/home/Testimonials";

export async function SubServicePageView({ page, parent }: { page: SubServicePage; parent: Service }) {
  const { locale, t, localize: loc } = await getLocalized();
  const path = `/services/${page.parent}/${page.slug}`;
  // An approved body-copy change from the SEO dashboard (intro, extra sections, FAQs), if any.
  const p = withContentOverride(locale, path, loc(page));
  const parentService = loc(parent);
  const siblings = getSubServicePagesFor(page.parent)
    .filter((other) => other.slug !== page.slug)
    .map((other) => loc(other));
  const relatedServices = page.related
    .map((slug) => getServiceBySlug(slug))
    .filter((service): service is Service => Boolean(service))
    .map((service) => loc(service));
  // A second photo beside the intro: the page's own choice, else the parent
  // service's photo, never the same file as the hero.
  const figure = page.contentImage ?? (parent.heroImage !== page.image ? parent.heroImage : undefined);
  const heroScene = imageAlts[page.image] ? t(imageAlts[page.image]) : undefined;
  const heading = seoH1(locale, path, t("{service} in Dubai", { service: p.title }));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteConfig.url}${localizePath(path, locale)}#service`,
      name: p.title,
      serviceType: parentService.title,
      description: p.metaDescription,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      url: `${siteConfig.url}${localizePath(path, locale)}`,
      image: absoluteUrl(page.image),
      provider: organizationRef(locale),
      areaServed: dubaiCity(t),
    },
    speakableWebPage(`${siteConfig.url}${localizePath(path, locale)}`, heading, locale, `${siteConfig.url}${localizePath(path, locale)}#service`),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: stripRichText(faq.answer) },
      })),
    },
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="relative overflow-hidden bg-ink-950">
        <Image
          src={page.image}
          alt={heroScene ? t("{service} in Dubai: {scene}", { service: p.title, scene: heroScene }) : heading}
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
              { label: parentService.shortTitle, href: `/services/${page.parent}` },
              { label: p.title },
            ]}
          />
          <div className="flex flex-col gap-4">
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {heading}
            </h1>
            <p className="max-w-xl text-lg text-ink-200">{p.tagline}</p>
          </div>
          <HeroContactButtons />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container
          className={`grid grid-cols-1 items-start gap-10 ${figure ? "lg:grid-cols-[1.3fr_1fr] lg:gap-14" : "mx-auto max-w-3xl"}`}
        >
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-ink-100 bg-surface p-5 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("In Brief")}</p>
              <p data-speakable className="mt-2 text-base leading-relaxed text-ink-800">{p.quickAnswer}</p>
            </div>
            {(p.introOverride ?? p.intro).map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-ink-600">
                {renderRichText(paragraph)}
              </p>
            ))}
          </div>
          {figure && (
            <ContentFigure
              src={figure}
              fallbackAlt={heading}
              className={page.contentImage && page.contentImagePortrait ? "aspect-[3/4]! lg:sticky lg:top-28" : ""}
            />
          )}
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("When You Need This")} title={t("Signs You May Need {service}", { service: p.title })} compact />
          <ul className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {p.signs.map((sign) => (
              <li key={sign} className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-card">
                <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-ink-700">{sign}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("What We Do")} title={t("What {service} Covers", { service: p.title })} compact />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {p.scope.map((item) => (
              <article key={item.title} className="flex flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
                <CheckCircle2 className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{renderRichText(item.text)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("Our Process")} title={t("How It Works")} />
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-[15px] font-bold text-ink-900">{step.title}</h3>
                <p className="text-[13px] leading-relaxed text-ink-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ServiceBrands slug={page.parent} />

      <section className="py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-6">
          <SectionHeading align="left" eyebrow={t("Good to Know")} title={t("What Affects Time and Cost")} compact />
          <p className="text-base leading-relaxed text-ink-600">
            {t("Every property is different, so we confirm the price before any work starts. These are the things that most often change the time and cost.")}
          </p>
          <ul className="flex flex-col gap-3">
            {p.factors.map((factor) => (
              <li key={factor} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {p.sectionsOverride && (
        <ServiceExtraSections sections={p.sectionsOverride.map((section) => ({ title: section.heading, paragraphs: section.paragraphs }))} />
      )}

      <Testimonials limit={6} />

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("FAQ")} title={t("{service} Questions", { service: p.title })} compact />
          <div className="mx-auto w-full max-w-3xl">
            <Accordion items={p.faqs} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            align="left"
            eyebrow={t("Explore More")}
            title={t("More {service} Services", { service: parentService.shortTitle })}
            compact
          />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <Link
                href={`/services/${page.parent}`}
                className="flex h-full items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-5 font-semibold text-ink-900 shadow-card transition-shadow hover:shadow-card-hover"
              >
                {parentService.title}
                <ArrowRight className="h-4 w-4 shrink-0 text-primary rtl:rotate-180" aria-hidden="true" />
              </Link>
            </li>
            {siblings.map((sibling) => (
              <li key={sibling.slug}>
                <Link
                  href={`/services/${sibling.parent}/${sibling.slug}`}
                  className="flex h-full items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-5 font-semibold text-ink-900 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  {sibling.title}
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary rtl:rotate-180" aria-hidden="true" />
                </Link>
              </li>
            ))}
            {relatedServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-5 font-semibold text-ink-900 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  {service.title}
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary rtl:rotate-180" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-16 sm:py-20">
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {t("Need {service}?", { service: p.title })}
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-ink-200 sm:text-lg">
            {t("Get a free quote today and let our expert technicians bring reliable {service} to your Dubai property.", { service: lowerKeepAcronyms(p.title) })}
          </p>
          <Button href="#quote" variant="light" size="lg">
            {t("Get a Free Quote")}
          </Button>
        </Container>
      </section>
      <Testimonials limit={6} topic={page.parent.includes("painting") ? "painting" : undefined} />
      <QuoteSection />
    </>
  );
}
