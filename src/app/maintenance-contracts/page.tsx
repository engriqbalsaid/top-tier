import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Home, Building, Briefcase, Landmark } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { QuoteSection } from "@/components/home/QuoteSection";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Annual Maintenance Contracts in Dubai",
  description:
    "Annual maintenance contracts for villas, apartments, offices and commercial properties in Dubai — AC, plumbing, electrical and painting from one provider.",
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

const steps = [
  {
    title: "Choose What to Cover",
    text: "Pick the services you want included — AC, plumbing, electrical, painting, carpentry and general repairs — for one property or several.",
  },
  {
    title: "We Assess the Property",
    text: "We look at the property, its systems and any existing issues, then send a free written quote.",
  },
  {
    title: "Scope and Visits Are Agreed",
    text: "What each visit covers and how often we visit are set out in your quotation, so you know what you are getting before you commit.",
  },
  {
    title: "Ongoing Support",
    text: "You get a single point of contact, faster response times as a contract holder and a record of the work carried out.",
  },
];

const coverage = [
  { label: "AC maintenance & repair", href: "/services/ac-maintenance-repair" },
  { label: "Plumbing", href: "/services/plumbing" },
  { label: "Electrical", href: "/services/electrical" },
  { label: "Painting", href: "/services/painting" },
  { label: "Carpentry", href: "/services/carpentry" },
  { label: "Water heaters", href: "/services/water-heater" },
  { label: "Waterproofing", href: "/services/waterproofing" },
];

const propertyTypes = [
  {
    label: "Villas",
    href: "/services/villa-maintenance",
    text: "Villas have more systems to look after — several AC units, a bigger electrical load and exterior surfaces. A contract puts them all on one schedule.",
  },
  {
    label: "Apartments",
    href: "/services/apartment-maintenance",
    text: "Regular AC, plumbing and electrical checks for apartment owners and landlords, planned around building access rules.",
  },
  {
    label: "Offices & commercial",
    href: "/services/commercial-maintenance",
    text: "Planned maintenance for offices, shops and commercial units, scheduled to keep disruption to your business low.",
  },
];

const faqs = [
  {
    question: "What is an annual maintenance contract (AMC)?",
    answer:
      "An annual maintenance contract is an ongoing arrangement where we look after the technical systems in your property — such as AC, plumbing and electrical — on a regular schedule, instead of only when something breaks.",
  },
  {
    question: "How much does a maintenance contract cost in Dubai?",
    answer:
      "It depends on the property size, the number of AC units, which services you include and how often we visit, so we quote each property individually. Request a free quote and you will receive a clear written scope and price before anything starts.",
  },
  {
    question: "What can a maintenance contract include?",
    answer:
      "You choose the scope. Common choices are AC servicing, plumbing and water heater checks, electrical checks, painting touch-ups, carpentry and general repairs.",
  },
  {
    question: "Do you offer contracts for apartments and commercial properties?",
    answer:
      "Yes. We offer maintenance contracts for villas, apartments, offices and commercial properties, and we work with landlords, property managers and real estate companies.",
  },
  {
    question: "What is the difference between a contract and one-off visits?",
    answer:
      "A one-off visit fixes a specific fault. A contract suits owners and landlords who want regular checks so small issues are caught early, and contract holders get faster response times.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send us a request through the form below or on WhatsApp with your property type and the services you want covered. We will assess the property and send a free written quote.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function MaintenanceContractsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Maintenance Contracts" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Annual Maintenance Contracts in Dubai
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

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="How It Works"
            title="How Our Maintenance Contracts Work"
            description="A clear, simple process from the first enquiry to ongoing support."
          />
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
                <span className="text-sm font-bold text-primary">Step {index + 1}</span>
                <h3 className="mt-2 text-lg font-extrabold leading-tight text-ink-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-6">
          <SectionHeading align="left" eyebrow="Scope" title="What a Contract Can Cover" />
          <p className="text-base leading-relaxed text-ink-600">
            One provider can look after the trades a property needs, so you are not coordinating separate
            contractors for each one.
          </p>
          <ul className="flex flex-wrap gap-3">
            {coverage.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-4 text-xl font-extrabold text-ink-900">Why Contract Prices Vary</h3>
          <p className="text-base leading-relaxed text-ink-600">
            Property size, the number of AC units, the services included and how often we visit all change the
            scope of work. That is why we quote every property individually after an assessment instead of
            publishing a fixed price.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="By Property" title="Maintenance Contracts by Property Type" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {propertyTypes.map((type) => (
              <article key={type.label} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
                <h3 className="text-lg font-extrabold text-ink-900">{type.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{type.text}</p>
                <Link href={type.href} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="FAQ" title="Maintenance Contract Questions" />
          <div className="mx-auto w-full max-w-3xl">
            <Accordion items={faqs} />
          </div>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
