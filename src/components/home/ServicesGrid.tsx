import Link from "@/i18n/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import { services as allServices, featuredServiceSlugs } from "@/lib/services-data";
import { getLocalized } from "@/i18n/server";

export async function ServicesGrid() {
  const { t, localize } = await getLocalized();
  const services = localize(allServices);
  const featured = featuredServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="py-20 sm:py-24" id="services">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("What We Do")}
          title={t("Our Technical Services")}
          description={t("From everyday repairs to complete property maintenance, our team provides reliable technical solutions for residential and commercial properties across Dubai.")}
        />

        <div className="flex flex-wrap justify-center gap-2">
          <span className="mb-2 w-full text-center text-sm font-semibold text-ink-500 sm:mb-0 sm:w-auto sm:me-1 sm:self-center">
            {t("What do you need help with?")}
          </span>
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-primary hover:bg-red-50 hover:text-primary"
            >
              <service.icon className="h-4 w-4" aria-hidden="true" />
              {service.shortTitle}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button href="/services" variant="outline" icon={ChevronRight}>
            {t("View All Services")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
