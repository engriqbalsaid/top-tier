import type { Metadata } from "next";
import Image from "next/image";
import { Check, Home, Building, Briefcase, Landmark } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { QuoteSection } from "@/components/home/QuoteSection";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Maintenance Contracts",
  description:
    "Scheduled and on-demand maintenance contracts from Top Tier Technical Services for villas, apartments, offices and commercial properties across Dubai.",
  alternates: { canonical: "/maintenance-contracts" },
};

const benefits = [
  "Scheduled preventive maintenance visits",
  "Faster response times for contract holders",
  "Reduced unexpected repairs and downtime",
  "Dedicated point of contact for your property",
  "Multiple technical services under one provider",
];

const audiences = [
  { icon: Home, label: "Villas" },
  { icon: Building, label: "Apartments" },
  { icon: Briefcase, label: "Offices & Commercial" },
  { icon: Landmark, label: "Property Managers & Landlords" },
];

export default function MaintenanceContractsPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Maintenance Contracts" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Maintenance Contracts
          </h1>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Ongoing Support"
              title="Keep Your Property Running Smoothly"
              description="Top Tier supports villas, apartments, offices, commercial properties, property managers, landlords and real estate companies with ongoing technical maintenance — so small issues get resolved before they become costly problems."
            />
            <ul className="mt-8 flex flex-col gap-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#quote">Request a Maintenance Contract</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover">
            <Image
              src={images.maintenanceContracts}
              alt="Apartment interior maintained under a Top Tier maintenance contract in Dubai"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Who It's For" title="Built for Every Property Type" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => (
              <div
                key={audience.label}
                className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink-200 bg-white p-6 text-center shadow-card"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <audience.icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-ink-800">{audience.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
