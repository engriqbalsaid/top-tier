import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { getQuoteFormText } from "@/components/forms/quote-form-text";
import { siteConfig } from "@/lib/site-config";
import { organizationRef, websiteId } from "@/lib/schema";
import { workPhotos } from "@/lib/images";
import { ContentFigure } from "@/components/services/ContentFigure";
import { renderRichText } from "@/lib/rich-text";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate, tx } from "@/i18n/translate";

export async function generateMetadata(props: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/contact",
    title: translate(lang, "Contact Top Tier Technical Services"),
    description: translate(
      lang,
      "Get in touch with Top Tier Technical Services for maintenance, repair and renovation enquiries in Dubai — by phone, WhatsApp or our online quote form."
    ),
  });
}

const contactMethods = [
  {
    icon: Phone,
    label: tx("Call Us"),
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
  },
  {
    icon: MessageCircle,
    label: tx("WhatsApp"),
    value: siteConfig.phoneDisplay,
    href: siteConfig.whatsappHref(),
    external: true,
  },
  {
    icon: Mail,
    label: tx("Email"),
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

export default async function ContactPage() {
  const { t, locale } = await getLocalized();
  const formText = await getQuoteFormText();
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}${localizePath("/contact", locale)}#webpage`,
    url: `${siteConfig.url}${localizePath("/contact", locale)}`,
    name: t("Contact Top Tier Technical Services"),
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
          <Breadcrumbs items={[{ label: t("Contact Us") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{t("Contact Top Tier Technical Services")}</h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            {t("Reach us by phone, WhatsApp or the form below and we'll get back to you with a clear quotation.")}
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <method.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">
                    {t(method.label)}
                  </span>
                  <span dir="ltr" className="block break-words text-base font-bold text-ink-900 text-start rtl:text-end">{method.value}</span>
                </span>
              </a>
            ))}

            <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">
                  {t("Office")}
                </span>
                <span className="block text-base font-bold text-ink-900">{t(siteConfig.address.full)}</span>
                <a
                  href={siteConfig.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block py-1 text-sm font-semibold text-primary hover:underline"
                >
                  {t("Get directions")}
                </a>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">
                  {t("Coverage Area")}
                </span>
                <span className="block text-base font-bold text-ink-900">{t("Dubai, United Arab Emirates")}</span>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">
                  {t("Working Hours")}
                </span>
                {siteConfig.hours.map((h) => (
                  <span key={h.days} className="block text-sm font-semibold text-ink-900">
                    {t(h.days)}: {t(h.time)}
                  </span>
                ))}
              </span>
            </div>

            <ContentFigure
              src={workPhotos.painterUniform}
              fallbackAlt={t("Top Tier technician at work in Dubai")}
              className="aspect-[3/4]! max-w-sm"
            />
          </div>

          <QuoteForm text={formText} />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-3xl flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("See the Kind of Work We Do")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {renderRichText(t("Photos from our own jobs across Dubai, from painting and floor coating to furniture refinishing. See more in our [[projects|/projects]]."))}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[workPhotos.wallGreyPanelled, workPhotos.epoxyStudio, workPhotos.patioSet].map((src) => (
              <ContentFigure key={src} src={src} fallbackAlt={t("Top Tier job photo in Dubai")} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("What Happens After You Get in Touch")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {t("We reply by phone or WhatsApp to understand the problem, confirm which service you need and agree a visit time that suits you. For most jobs we confirm the scope and price before any work starts, so there are no surprises on the day. If the job needs an inspection first, we tell you what we will check and how the quotation will be worked out.")}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("What to Include in Your Message")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {t("A short description of the problem, your area in Dubai and whether the property is a villa, apartment or office. A photo or short video of the AC unit, leak, socket or wall helps us bring the right parts and give a more accurate quote. If you have several small jobs, list them together so we can plan one visit instead of several.")}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("Urgent Problems")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {t("For a burst pipe, a major leak or an electrical fault, call us rather than using the form, and switch off the water or power at the main valve or breaker if it is safe to do so. We are closed on Sundays; enquiries are answered on the next working day.")}
            </p>
            <p className="text-base leading-relaxed text-ink-600">
              {renderRichText(t("See our [[urgent repairs|/services/emergency-maintenance/urgent-repairs]] and [[emergency maintenance|/services/emergency-maintenance]] pages for what we handle when something cannot wait."))}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("Not Sure Which Service You Need?")}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {renderRichText(t("Browse our [[full list of services|/services]] — from [[AC maintenance & repair|/services/ac-maintenance-repair]] and [[plumbing|/services/plumbing]] to [[villa maintenance|/services/villa-maintenance]] — or ask about an [[annual maintenance contract|/maintenance-contracts]] if you would like regular scheduled visits. You can also see examples of our [[recent projects|/projects]] or read more [[about our company|/about]]."))}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {t("We work across Dubai, including Downtown Dubai, Dubai Marina, JBR, Business Bay, JLT, JVC, Al Barsha, Dubai Hills Estate, Arabian Ranches, Emirates Hills, The Springs & The Meadows, Mirdif and Dubai Silicon Oasis. Landlords and property managers with several units can send one message listing every property, and we will plan the visits together.")}
          </p>
        </Container>
      </section>
    </>
  );
}
