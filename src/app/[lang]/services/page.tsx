import { isServiceOfferedInArea, movedAreaPage } from "@/lib/service-area-rules";
import Link from "@/i18n/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ServicesBrowser } from "@/components/services/ServicesBrowser";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { tradeServices as allTrade, propertyServices as allProperty } from "@/lib/services-data";
import { dubaiAreaList } from "@/lib/dubai-areas";
import { getLocalized } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";
import { renderRichText } from "@/lib/rich-text";


export async function generateMetadata(props: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/services",
    title: translate(lang, "Maintenance & Technical Services in Dubai"),
    description: translate(
      lang,
      "Every maintenance and technical service we offer in Dubai: AC, plumbing, electrical, painting, carpentry, cleaning and more. One team, quote first."
    ),
  });
}

export default async function ServicesPage() {
  const { t, localize } = await getLocalized();
  const tradeServices = localize(allTrade);
  const propertyServices = localize(allProperty);
  const toItem = (service: (typeof tradeServices)[number]) => ({
    slug: service.slug,
    searchText: [service.title, service.shortTitle, service.tagline, service.description].join(" "),
    card: <ServiceCard service={service} />,
  });
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: t("Services") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {t("Maintenance & Technical Services in Dubai")}
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            {t("From everyday repairs to complete property maintenance, our team provides reliable technical solutions for residential and commercial properties across Dubai.")}
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <ServicesBrowser
            labels={{
              label: t("Search services"),
              placeholder: t("Search services, e.g. AC repair, plumbing, painting"),
              clear: t("Clear search"),
              empty: t("No services match your search. Try a different word, or send us the job on WhatsApp and we will point you to the right team."),
              result: t("1 service found"),
              results: t("{count} services found"),
            }}
            groups={[
              { id: "trade", eyebrow: t("Trade Services"), title: t("By Type of Work"), items: tradeServices.map(toItem) },
              { id: "property", eyebrow: t("Property Maintenance"), title: t("By Property Type"), items: propertyServices.map(toItem) },
            ]}
          />
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("Which Service Do You Need?")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {renderRichText(t("If one thing has gone wrong — the AC has stopped cooling, a tap is leaking or a socket has stopped working — choose the trade service for that job, such as [[AC maintenance & repair|/services/ac-maintenance-repair]], [[plumbing|/services/plumbing]] or [[electrical work|/services/electrical]]. If you have several small jobs, or want one team looking after the whole property, choose the maintenance service for your property type instead."))}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("One-Off Visit or Maintenance Contract")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {renderRichText(t("Every service can be booked as a single visit. For [[villas|/services/villa-maintenance]], [[apartments|/services/apartment-maintenance]] and [[commercial properties|/services/commercial-maintenance]] we also offer [[annual maintenance contracts|/maintenance-contracts]] with scheduled visits, so AC servicing, water heater checks and small repairs happen on a plan rather than after something breaks."))}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("How Quotes Work")}</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {renderRichText(t("Tell us what you need by phone, WhatsApp or the quote form, ideally with a photo. We confirm the scope and price before any work starts, so you know the cost up front. Several jobs can usually be combined into one visit, which saves you a second call-out. See [[recent projects|/projects]] for examples of the work we do."))}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t("Areas We Cover in Dubai")}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {t("Our technicians work across Dubai, including")}{" "}
            {dubaiAreaList.map((area, index) => (
              <span key={area.slug}>
                {/* Link only to area pages that exist (each has its own local guide). */}
                {movedAreaPage("ac-maintenance-repair", area.slug) ? (
                  <Link href={movedAreaPage("ac-maintenance-repair", area.slug)!} className="font-semibold text-primary hover:underline">
                    {t(area.name)}
                  </Link>
                ) : isServiceOfferedInArea("ac-maintenance-repair", area.slug) ? (
                  <Link href={`/services/ac-maintenance-repair/${area.slug}`} className="font-semibold text-primary hover:underline">
                    {t(area.name)}
                  </Link>
                ) : (
                  t(area.name)
                )}
                {index < dubaiAreaList.length - 2 ? t(", ") : index === dubaiAreaList.length - 2 ? ` ${t("and")} ` : ""}
              </span>
            ))}
            . {t("Each service page lists the areas where that service is available.")}{" "}
            {renderRichText(t("For everything we do in one community, see [[apartment maintenance in Downtown Dubai|/areas/downtown-dubai-maintenance-services]] and [[villa maintenance in Meydan|/areas/meydan-maintenance-services]]."))}
          </p>
        </Container>
      </section>

      <EmergencyCTA />
    </>
  );
}
