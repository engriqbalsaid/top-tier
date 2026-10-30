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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
