import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { organizationRef, websiteId } from "@/lib/schema";
import Image from "next/image";
import { Target, HeartHandshake, ShieldCheck, Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconBox } from "@/components/ui/IconBox";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { BrandGroupList } from "@/components/services/ServiceBrands";
import { brandTrades } from "@/lib/service-brands";
import { images } from "@/lib/images";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate, tx } from "@/i18n/translate";
import { renderRichText } from "@/lib/rich-text";


export async function generateMetadata(props: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/about",
    title: translate(lang, "About Top Tier Technical Services"),
    description: translate(
      lang,
      "Top Tier Technical Services is a Dubai maintenance company looking after villas, apartments, offices and commercial properties with one licensed team."
    ),
  });
}

const values = [
  {
    icon: Target,
    title: tx("Clear Communication"),
    description: tx("We explain the work required and the cost involved before we start."),
  },
  {
    icon: HeartHandshake,
    title: tx("Dependable Service"),
    description: tx("We turn up when we say we will and follow through on the agreed scope of work."),
  },
  {
    icon: ShieldCheck,
    title: tx("Careful Workmanship"),
    description: tx("Our technicians protect your property and work to a professional standard."),
  },
  {
    icon: Building2,
    title: tx("Built for Dubai"),
    description: tx("Our services are shaped around the needs of Dubai villas, apartments and businesses."),
  },
];

export default async function AboutPage() {
  const { t, locale } = await getLocalized();
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.url}${localizePath("/about", locale)}#webpage`,
    url: `${siteConfig.url}${localizePath("/about", locale)}`,
    name: t("About Top Tier Technical Services"),
    inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
    isPartOf: { "@id": websiteId(locale) },
    about: organizationRef(locale),
    mainEntity: organizationRef(locale),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: t("About Us") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{t("About Top Tier Technical Services")}</h1>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover">
            <Image
              src={images.aboutVilla}
              alt={t("Bedroom finished by Top Tier Technical Services with a painted grey panelled wall")}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-primary ring-1 ring-inset ring-red-200">
              {t("Dubai, United Arab Emirates")}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              {t("A Technical Partner for Your Property")}
            </h2>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
              {renderRichText(t("Top Tier Technical Services is a Dubai-based technical maintenance and property services company. We work with villa owners, apartment residents, landlords, property managers and businesses who need dependable [[AC|/services/ac-maintenance-repair]], [[electrical|/services/electrical]], [[plumbing|/services/plumbing]], [[painting|/services/painting]], [[carpentry|/services/carpentry]] and general maintenance support."))}
            </p>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
              {renderRichText(t("Rather than juggling several different contractors for different trades, our customers rely on one team that can handle the full range of technical work a property needs — from a single repair to [[ongoing scheduled maintenance|/maintenance-contracts]]. Take a look at our [[full list of services|/services]] or browse [[recent projects|/projects]] across Dubai."))}
            </p>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
              {renderRichText(t("For owners, landlords and managers we also provide [[villa maintenance|/services/villa-maintenance]], [[apartment maintenance|/services/apartment-maintenance]], [[commercial property maintenance|/services/commercial-maintenance]] and wider [[property maintenance|/services/property-maintenance]] across Dubai."))}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow={t("Our City")}
            title={t("Proudly Serving All of Dubai")}
            description={t("From desert communities to the Palm, Downtown and beyond — we maintain properties across every corner of Dubai.")}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {images.dubaiLandmarks.map((landmark) => (
              <div
                key={landmark.src}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card"
              >
                <Image
                  src={landmark.src}
                  alt={t(landmark.alt)}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow={t("How We Work")} title={t("What You Can Expect From Us")} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-card">
                <IconBox icon={value.icon} tone="primary" />
                <h3 className="text-base font-bold text-ink-900">{t(value.title)}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{t(value.description)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t("Company Details")}</h2>
            <dl className="grid grid-cols-1 gap-3 text-sm text-ink-700 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-ink-900">{t("Registered name")}</dt>
              <dd>{t(siteConfig.legalName)}</dd>
              <dt className="font-semibold text-ink-900">{t("Established")}</dt>
              <dd>{t(siteConfig.establishedLabel)}</dd>
              <dt className="font-semibold text-ink-900">{t("Owner")}</dt>
              <dd>{siteConfig.owner}</dd>
              <dt className="font-semibold text-ink-900">{t("Company type")}</dt>
              <dd>{t(siteConfig.licenceType)}</dd>
              <dt className="font-semibold text-ink-900">{t("Trade licence no.")}</dt>
              <dd>{siteConfig.tradeLicenceNumber}</dd>
              <dt className="font-semibold text-ink-900">{t("Office")}</dt>
              <dd>{t(siteConfig.address.full)}</dd>
              <dt className="font-semibold text-ink-900">{t("Phone & WhatsApp")}</dt>
              <dd>
                <a href={siteConfig.phoneHref} className="font-semibold text-primary hover:underline"><span dir="ltr">{siteConfig.phoneDisplay}</span></a>
              </dd>
              <dt className="font-semibold text-ink-900">{t("Email")}</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary hover:underline"><span dir="ltr">{siteConfig.email}</span></a>
              </dd>
              <dt className="font-semibold text-ink-900">{t("Customer service hours")}</dt>
              <dd>{siteConfig.hours.map((h) => `${t(h.days)}: ${t(h.time)}`).join("; ")}</dd>
              <dt className="font-semibold text-ink-900">{t("Google Business Profile")}</dt>
              <dd>
                <a href={siteConfig.googleProfileShareUrl} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">
                  {t("See our profile and reviews on Google")}
                </a>
              </dd>
            </dl>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t("Our Specialist Brands")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {t("{name} also runs two specialist brands for customers who need a single trade:", { name: t(siteConfig.legalName) })}
            </p>
            <ul className="flex flex-col gap-3 text-base text-ink-700">
              <li>
                <a href="https://acexpertsdubai.com" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{t("AC Experts Dubai")}</a>{" "}
                — {t("AC repair, servicing, cleaning and installation.")}
              </li>
              <li>
                <a href="https://rapidplumbersdubai.com" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{t("Rapid Plumbers Dubai")}</a>{" "}
                — {t("emergency plumbing, leak repair and water heaters.")}
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow={t("Trusted Brands")}
            title={t("Brands We Install and Use")}
            description={t("The product brands we use across our main trades. The right one for your job depends on the work and your property.")}
            compact
          />
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
            {brandTrades.map((trade) => (
              <div key={trade.trade} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-extrabold tracking-tight text-ink-900">{t(trade.trade)}</h3>
                  <p className="text-sm text-ink-600">{t(trade.intro)}</p>
                </div>
                <BrandGroupList groups={trade.groups} />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-ink-500">{t("All brand names belong to their respective owners.")}</p>
        </Container>
      </section>

      <Testimonials />
      <WhyChooseUs />
      <EmergencyCTA />
    </>
  );
}
