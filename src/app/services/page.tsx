import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { tradeServices, propertyServices } from "@/lib/services-data";
import { dubaiAreaList } from "@/lib/dubai-areas";

export const metadata: Metadata = {
  title: "Maintenance & Technical Services in Dubai",
  description:
    "AC, electrical, plumbing, painting, carpentry, waterproofing and renovation services across Dubai — one licensed team for homes and businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Maintenance &amp; Technical Services in Dubai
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

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">Which Service Do You Need?</h2>
            <p className="text-base leading-relaxed text-ink-600">
              If one thing has gone wrong — the AC has stopped cooling, a tap is leaking or a socket has
              stopped working — choose the trade service for that job, such as{" "}
              <Link href="/services/ac-maintenance-repair" className="font-semibold text-primary hover:underline">AC maintenance &amp; repair</Link>,{" "}
              <Link href="/services/plumbing" className="font-semibold text-primary hover:underline">plumbing</Link> or{" "}
              <Link href="/services/electrical" className="font-semibold text-primary hover:underline">electrical work</Link>.
              If you have several small jobs, or want one team looking after the whole property, choose the
              maintenance service for your property type instead.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">One-Off Visit or Maintenance Contract</h2>
            <p className="text-base leading-relaxed text-ink-600">
              Every service can be booked as a single visit. For{" "}
              <Link href="/services/villa-maintenance" className="font-semibold text-primary hover:underline">villas</Link>,{" "}
              <Link href="/services/apartment-maintenance" className="font-semibold text-primary hover:underline">apartments</Link> and{" "}
              <Link href="/services/commercial-maintenance" className="font-semibold text-primary hover:underline">commercial properties</Link>{" "}
              we also offer{" "}
              <Link href="/maintenance-contracts" className="font-semibold text-primary hover:underline">annual maintenance contracts</Link>{" "}
              with scheduled visits, so AC servicing, water heater checks and small repairs happen on a plan
              rather than after something breaks.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">How Quotes Work</h2>
            <p className="text-base leading-relaxed text-ink-600">
              Tell us what you need by phone, WhatsApp or the quote form, ideally with a photo. We confirm the
              scope and price before any work starts, so you know the cost up front. Several jobs can usually
              be combined into one visit, which saves you a second call-out. See{" "}
              <Link href="/projects" className="font-semibold text-primary hover:underline">recent projects</Link>{" "}
              for examples of the work we do.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-ink-900">Areas We Cover in Dubai</h2>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            Our technicians work across Dubai, including{" "}
            {dubaiAreaList.map((area, index) => (
              <span key={area.slug}>
                <Link href={`/services/ac-maintenance-repair/${area.slug}`} className="font-semibold text-primary hover:underline">
                  {area.name}
                </Link>
                {index < dubaiAreaList.length - 2 ? ", " : index === dubaiAreaList.length - 2 ? " and " : ""}
              </span>
            ))}
            . Each service page lists the areas where that service is available.
          </p>
        </Container>
      </section>

      <EmergencyCTA />
    </>
  );
}
