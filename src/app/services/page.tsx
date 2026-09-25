import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { tradeServices, propertyServices } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Our Technical Services",
  description:
    "Explore all technical maintenance, repair and renovation services offered by Top Tier Technical Services across Dubai — AC, electrical, plumbing, painting, carpentry and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Our Technical Services
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            From everyday repairs to complete property maintenance, our team provides reliable
            technical solutions for residential and commercial properties across Dubai.
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-8">
            <SectionHeading align="left" eyebrow="Trade Services" title="By Type of Work" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {tradeServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <SectionHeading align="left" eyebrow="Property Maintenance" title="By Property Type" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {propertyServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <EmergencyCTA />
    </>
  );
}
