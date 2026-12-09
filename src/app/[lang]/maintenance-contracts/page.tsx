import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/link";
import { Check, Home, Building, Briefcase, Landmark, FileText, Clock3, PhoneCall, ClipboardList } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { QuoteSection } from "@/components/home/QuoteSection";
import { ServiceExtraSections } from "@/components/services/ServiceExtraSections";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { images, imageAlts } from "@/lib/images";
import { getLocalized } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate, tx } from "@/i18n/translate";


export async function generateMetadata(props: PageProps<"/[lang]/maintenance-contracts">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/maintenance-contracts",
    title: translate(lang, "Annual Maintenance Contract (AMC) in Dubai"),
    description: translate(
      lang,
      "Annual maintenance contract (AMC) in Dubai for villas, apartments and offices: AC, plumbing, electrical and painting on one schedule. Free quote."
    ),
  });
}

const benefits = [
  tx("Scheduled preventive maintenance visits"),
  tx("Faster response times for contract holders"),
  tx("Reduced unexpected repairs and downtime"),
  tx("Dedicated point of contact for your property"),
  tx("Multiple technical services under one provider"),
];

const audiences = [
  { icon: Home, label: tx("Villas") },
  { icon: Building, label: tx("Apartments") },
  { icon: Briefcase, label: tx("Offices & Commercial") },
  { icon: Landmark, label: tx("Property Managers & Landlords") },
];

const steps = [
  {
    title: tx("Choose What to Cover"),
    text: tx("Pick the services you want included — AC, plumbing, electrical, painting, carpentry and general repairs — for one property or several."),
  },
  {
    title: tx("We Assess the Property"),
    text: tx("We look at the property, its systems and any existing issues, then send a free written quote."),
  },
  {
    title: tx("Scope and Visits Are Agreed"),
    text: tx("What each visit covers and how often we visit are set out in your quotation, so you know what you are getting before you commit."),
  },
  {
    title: tx("Ongoing Support"),
    text: tx("You get a single point of contact, faster response times as a contract holder and a record of the work carried out."),
  },
];

const coverage = [
  { label: tx("AC maintenance & repair"), href: "/services/ac-maintenance-repair" },
  { label: tx("Plumbing"), href: "/services/plumbing" },
  { label: tx("Electrical"), href: "/services/electrical" },
  { label: tx("Painting"), href: "/services/painting" },
  { label: tx("Carpentry"), href: "/services/carpentry" },
  { label: tx("Water heaters"), href: "/services/water-heater" },
  { label: tx("Waterproofing"), href: "/services/waterproofing" },
];

const propertyTypes = [
  {
    label: tx("Villas"),
    href: "/services/villa-maintenance",
    linkText: tx("Villa maintenance in Dubai"),
    text: tx("Villas have more systems to look after — several AC units, a bigger electrical load and exterior surfaces. A contract puts them all on one schedule."),
  },
  {
    label: tx("Apartments"),
    href: "/services/apartment-maintenance",
    linkText: tx("Apartment maintenance in Dubai"),
    text: tx("Regular AC, plumbing and electrical checks for apartment owners and landlords, planned around building access rules."),
  },
  {
    label: tx("Offices & commercial"),
    href: "/services/commercial-maintenance",
    linkText: tx("Commercial property maintenance in Dubai"),
    text: tx("Planned maintenance for offices, shops and commercial units, scheduled to keep disruption to your business low."),
  },
];

const faqs = [
  {
    question: tx("What is an annual maintenance contract (AMC)?"),
    answer: tx("An annual maintenance contract is an ongoing arrangement where we look after the technical systems in your property — such as AC, plumbing and electrical — on a regular schedule, instead of only when something breaks."),
  },
  {
    question: tx("How much does a maintenance contract cost in Dubai?"),
    answer: tx("It depends on the property size, the number of AC units, which services you include and how often we visit, so we quote each property individually. Request a free quote and you will receive a clear written scope and price before anything starts."),
  },
  {
    question: tx("What can a maintenance contract include?"),
    answer: tx("You choose the scope. Common choices are AC servicing, plumbing and water heater checks, electrical checks, painting touch-ups, carpentry and general repairs."),
  },
  {
    question: tx("Do you offer contracts for apartments and commercial properties?"),
    answer: tx("Yes. We offer maintenance contracts for villas, apartments, offices and commercial properties, and we work with landlords, property managers and real estate companies."),
  },
  {
    question: tx("What is the difference between a contract and one-off visits?"),
    answer: tx("A one-off visit fixes a specific fault. A contract suits owners and landlords who want regular checks so small issues are caught early, and contract holders get faster response times."),
  },
  {
    question: tx("Can I get a maintenance contract for AC only?"),
    answer: tx("Yes. You choose the scope, so a contract can cover AC servicing alone or several trades together. Tell us the number of AC units and how often you want them serviced and we will quote it."),
  },
  {
    question: tx("What should an annual maintenance contract include in writing?"),
    answer: tx("It should list the services covered, how many visits you get and when, how quickly the provider responds, and what is charged extra. Our quotation sets out the scope and visit schedule before you commit."),
  },
  {
    question: tx("Are emergencies covered by a maintenance contract?"),
    answer: tx("Contract holders get faster response times. Whether urgent call-outs are included, or charged per visit, is set out in your quotation, so you know before you sign. For an urgent problem, call or WhatsApp us; we are open from 8:00 AM to 8:00 PM, seven days a week."),
  },
  {
    question: tx("What does a villa maintenance contract cost in Dubai?"),
    answer: tx("Our villa maintenance page shows typical market ranges for a yearly contract by villa size and scope. We give you an exact written price after assessing your villa."),
  },
  {
    question: tx("What is the difference between a comprehensive and a non-comprehensive AMC?"),
    answer: tx("A comprehensive AMC usually covers visits, labour and parts in one yearly price, while a non-comprehensive AMC usually covers visits and labour with parts charged separately. The terms vary between providers, so ask for the definition in writing. Our quotation states what is covered and what is charged extra."),
  },
  {
    question: tx("Is an annual maintenance contract worth it for a single apartment?"),
    answer: tx("It can be, particularly if you rent the apartment out or are often away, because regular AC, plumbing and electrical checks catch small faults early. If you only need one fault fixed, a one-off visit is the simpler choice. Tell us about the apartment and we will quote a contract or a visit, so you can compare the two."),
  },
  {
    question: tx("How do I get started?"),
    answer: tx("Send us a request through the form below or on WhatsApp with your property type and the services you want covered. We will assess the property and send a free written quote."),
  },
];

export default async function MaintenanceContractsPage() {
  const { t } = await getLocalized();
  const extraSections = [
    {
      title: t("Questions to Ask Before You Sign a Maintenance Contract"),
      paragraphs: [t("Contracts differ a lot in what they actually promise. These four questions help you compare them fairly.")],
      points: [
        { title: t("What Is Covered?"), text: t("Ask for the list of services in writing, so you know which trades and which systems are included."), icon: ClipboardList },
        { title: t("How Often Are the Visits?"), text: t("The number and timing of visits should be set out in the contract, not left open."), icon: Clock3 },
        { title: t("How Fast Is the Response?"), text: t("Ask what response contract holders get when something fails, and who you call."), icon: PhoneCall },
        { title: t("Is There a Record of the Work?"), text: t("A record of each visit helps you and any landlord or manager track what has been done."), icon: FileText },
      ],
    },
    {
      title: t("What an Annual Maintenance Contract Usually Includes"),
      paragraphs: [
        t("An AMC is built from the trades and checks you choose. This table shows the checks that usually belong to each trade in a villa or apartment contract. Your quotation lists exactly what is included."),
      ],
      table: {
        caption: t("Typical checks in an annual maintenance contract"),
        headers: [t("Trade"), t("Typical checks on a visit"), t("Usual timing")],
        rows: [
          [t("AC"), t("Filters and coils cleaned, drain line checked, cooling tested"), t("Every 3 to 4 months, with a full clean before summer")],
          [t("Plumbing"), t("Taps, pipes, drains and visible leaks checked"), t("Twice a year")],
          [t("Water heater"), t("Thermostat, safety valve and leaks checked"), t("Once a year")],
          [t("Electrical"), t("Breakers, sockets, switches and lights checked"), t("Once a year")],
          [t("Painting and carpentry"), t("Touch-ups, doors, hinges, locks and fittings adjusted"), t("As agreed, or as needed")],
        ],
      },
    },
    {
      title: t("Comprehensive or Non-Comprehensive AMC?"),
      paragraphs: [
        t("Providers in Dubai often describe a contract as comprehensive or non-comprehensive. The terms are not fixed, so ask each provider what its version covers and get the answer in writing."),
        t("Our guide to [[annual maintenance contracts in Dubai|/blog/annual-maintenance-contract-dubai]] explains what a contract should say and the red flags to avoid."),
      ],
      table: {
        caption: t("Comprehensive and non-comprehensive AMC compared"),
        headers: [t("Type"), t("What it usually means"), t("What to ask")],
        rows: [
          [t("Comprehensive"), t("Visits, labour and parts are covered by the yearly price"), t("Which parts and which exclusions apply")],
          [t("Non-comprehensive"), t("Visits and labour are covered, and parts are charged separately"), t("How parts are priced and approved")],
        ],
      },
    },
    {
      title: t("Contract or One-Off Visits?"),
      paragraphs: [t("Both are available from the same team. This table shows which suits which situation.")],
      table: {
        caption: t("Maintenance contract compared with one-off visits"),
        headers: [t("Situation"), t("Better fit"), t("Why")],
        rows: [
          [t("A single fault such as a leak or a dead socket"), t("One-off visit"), t("You pay for the job you need")],
          [t("A villa or apartment you want kept in good order"), t("Maintenance contract"), t("Regular checks catch small faults early")],
          [t("Several units or a rental portfolio"), t("Maintenance contract"), t("One team, one record and grouped visits")],
          [t("A property being handed over or let"), t("One-off checks"), t("A condition check and repairs before handover")],
        ],
      },
    },
  ];
  const localFaqs = faqs.map((faq) => ({ question: t(faq.question), answer: t(faq.answer) }));
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: t("Maintenance Contracts") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {t("Annual Maintenance Contracts in Dubai")}
          </h1>
          <HeroContactButtons light />
        </Container>
      </div>

      <section className="pt-12">
        <Container>
          <p
            data-speakable
            className="rounded-2xl border border-primary/20 bg-white p-6 text-base font-medium leading-relaxed text-ink-800 shadow-card sm:text-lg"
          >
            {t("An annual maintenance contract (AMC) in Dubai is an ongoing arrangement where one provider looks after a property's AC, plumbing, electrical systems, painting and repairs on a regular schedule. Top Tier Technical Services agrees the scope and visits in writing, gives contract holders faster response and quotes each property individually.")}
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={t("Ongoing Support")}
              title={t("Keep Your Property Running Smoothly")}
              description={t("Top Tier supports villas, apartments, offices, commercial properties, property managers, landlords and real estate companies with ongoing technical maintenance, so we fix small problems before they become costly.")}
            />
            <ul className="mt-8 flex flex-col gap-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {t(benefit)}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#quote">{t("Request a Maintenance Contract")}</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover">
            <Image
              src={images.maintenanceContracts}
              alt={t("Modern apartment interior in Dubai")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("Who It's For")} title={t("Built for Every Property Type")} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => (
              <div
                key={audience.label}
                className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink-200 bg-white p-6 text-center shadow-card"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <audience.icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-ink-800">{t(audience.label)}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow={t("How It Works")}
            title={t("How Our Maintenance Contracts Work")}
            description={t("A clear, simple process from the first enquiry to ongoing support.")}
          />
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
                <span className="text-sm font-bold text-primary">{t("Step {number}", { number: index + 1 })}</span>
                <h3 className="mt-2 text-lg font-extrabold leading-tight text-ink-900">{t(step.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{t(step.text)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div className="flex flex-col gap-6">
          <SectionHeading align="left" eyebrow={t("Scope")} title={t("What a Contract Can Cover")} />
          <p className="text-base leading-relaxed text-ink-600">
            {t("One provider can look after the trades a property needs, so you are not coordinating separate contractors for each one.")}
          </p>
          <ul className="flex flex-wrap gap-3">
            {coverage.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
                >
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-4 text-xl font-extrabold text-ink-900">{t("Why Contract Prices Vary")}</h3>
          <p className="text-base leading-relaxed text-ink-600">
            {t("Property size, the number of AC units, the services included and how often we visit all change the scope of work. That is why we quote every property individually after an assessment instead of publishing a fixed price.")}
          </p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card lg:sticky lg:top-28">
            <Image
              src={images.services["ac-maintenance-repair"]}
              alt={t(imageAlts[images.services["ac-maintenance-repair"]])}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("By Property")} title={t("Maintenance Contracts by Property Type")} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {propertyTypes.map((type) => (
              <article key={type.label} className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
                {(() => {
                  const photo = images.services[type.href.replace("/services/", "")];
                  return photo ? (
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={photo}
                        alt={imageAlts[photo] ? t(imageAlts[photo]) : t("{type} maintenance contract in Dubai", { type: t(type.label) })}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        quality={70}
                        className="object-cover"
                      />
                    </div>
                  ) : null;
                })()}
                <div className="p-6">
                <h3 className="text-lg font-extrabold text-ink-900">{t(type.label)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{t(type.text)}</p>
                <Link href={type.href} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                  {t(type.linkText)}
                </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ServiceExtraSections sections={extraSections} />

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow={t("FAQ")} title={t("Maintenance Contract Questions")} />
          <div className="mx-auto w-full max-w-3xl">
            <Accordion items={localFaqs} />
          </div>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
