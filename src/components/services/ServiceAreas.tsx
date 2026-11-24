import Link from "@/i18n/link";
import { MapPin } from "lucide-react";
import { renderRichText } from "@/lib/rich-text";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dubaiAreaList, getAreasForService } from "@/lib/dubai-areas";
import { isServiceOfferedInArea, movedAreaPage } from "@/lib/service-area-rules";
import { getAreaHub } from "@/lib/area-hubs";
import { getT } from "@/i18n/server";

export async function ServiceAreas({ slug, shortTitle }: { slug: string; shortTitle: string }) {
  // Umbrella pages (such as property maintenance) have no area pages of their own.
  // Meydan has an area hub instead of service + area pages: link it from the services it covers.
  const meydanHub = getAreaHub("meydan-maintenance-services");
  // The hub itself is the villa maintenance page for Meydan.
  const meydanLink = slug === "villa-maintenance" || meydanHub?.services.some((card) => card.href === `/services/${slug}`);
  if (getAreasForService(slug).length === 0 && !meydanLink) return null;
  const t = await getT();
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow={t("Coverage")}
          title={t("Where We Provide {service} in Dubai", { service: shortTitle })}
          description={t("Our technicians cover villas, apartments and commercial properties across Dubai, including:")}
        />
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {/* Every area is listed as coverage; only areas with their own page (or hub) are links. */}
          {dubaiAreaList.map((area) => {
            const label = t("{service} in {area}", { service: shortTitle, area: t(area.name) });
            const chip = "inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700";
            const pin = <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />;
            // An area page replaced by an area hub links to the hub instead.
            const href = isServiceOfferedInArea(slug, area.slug) ? `/services/${slug}/${area.slug}` : movedAreaPage(slug, area.slug);
            return href ? (
              <Link
                key={area.slug}
                href={href}
                className={`${chip} transition-colors hover:border-primary hover:text-primary`}
              >
                {pin}
                {label}
              </Link>
            ) : (
              <span key={area.slug} className={chip}>
                {pin}
                {label}
              </span>
            );
          })}
          {meydanLink && (
            <Link
              href="/areas/meydan-maintenance-services"
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
            >
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("{service} in {area}", { service: shortTitle, area: t("Meydan") })}
            </Link>
          )}
        </div>
        <p className="mx-auto max-w-2xl text-center text-sm text-ink-500">
          {renderRichText(t("Don't see your area listed? [[Contact us|/contact]] to confirm coverage for your location."))}
        </p>
      </Container>
    </section>
  );
}
