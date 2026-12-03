import { ChevronRight } from "lucide-react";
import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getT } from "@/i18n/server";
import { tx } from "@/i18n/translate";

// Plain text links from the homepage, our strongest page, to service and area
// pages that rank below page one, so visitors and crawlers reach them in one click.
const popularServices = [
  { label: tx("Villa maintenance in Dubai"), href: "/services/villa-maintenance" },
  { label: tx("Apartment maintenance"), href: "/services/apartment-maintenance" },
  { label: tx("Commercial property maintenance"), href: "/services/commercial-maintenance" },
  { label: tx("Water heater repair and replacement"), href: "/services/water-heater" },
  { label: tx("Water tank cleaning in Dubai"), href: "/services/water-tank-cleaning" },
  { label: tx("AC duct and vent cleaning"), href: "/services/ac-duct-cleaning" },
  { label: tx("Sofa cleaning"), href: "/services/sofa-carpet-cleaning/sofa-cleaning" },
  { label: tx("Annual maintenance contracts"), href: "/maintenance-contracts" },
];

const popularAreas = [
  { label: tx("Maintenance in Meydan"), href: "/areas/meydan-maintenance-services" },
  { label: tx("Maintenance in Downtown Dubai"), href: "/areas/downtown-dubai-maintenance-services" },
  { label: tx("All areas we serve"), href: "/areas" },
];

function LinkList({ items, t }: { items: { label: string; href: string }[]; t: (key: string) => string }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group inline-flex items-center gap-2 text-base font-semibold text-ink-800 transition-colors hover:text-primary"
          >
            <ChevronRight
              className="h-4 w-4 shrink-0 text-primary rtl:rotate-180"
              aria-hidden="true"
            />
            {t(item.label)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function PopularLinks() {
  const t = await getT();
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={t("Quick Links")}
          title={t("Popular Services and Areas")}
          description={t("Go straight to the service or area you need.")}
        />
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-ink-900">{t("Popular services")}</h3>
            <LinkList items={popularServices} t={t} />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-ink-900">{t("Areas we cover")}</h3>
            <LinkList items={popularAreas} t={t} />
          </div>
        </div>
      </Container>
    </section>
  );
}
