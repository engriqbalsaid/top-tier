import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import Image from "next/image";
import Link from "next/link";
import { Target, HeartHandshake, ShieldCheck, Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconBox } from "@/components/ui/IconBox";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Top Tier Technical Services",
  description:
    "Top Tier Technical Services is a Dubai maintenance company looking after villas, apartments, offices and commercial properties with one licensed team.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Clear Communication",
    description: "We explain the work required and the cost involved before we start.",
  },
  {
    icon: HeartHandshake,
    title: "Dependable Service",
    description: "We turn up when we say we will and follow through on the agreed scope of work.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Workmanship",
    description: "Our technicians protect your property and work to a professional standard.",
  },
  {
    icon: Building2,
    title: "Built for Dubai",
    description: "Our services are shaped around the needs of Dubai villas, apartments and businesses.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">About Top Tier Technical Services</h1>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover">
            <Image
              src={images.aboutVilla}
              alt="Modern villa in Dubai maintained by Top Tier Technical Services"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-primary ring-1 ring-inset ring-red-200">
              Dubai, United Arab Emirates
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              A Technical Partner for Your Property
            </h2>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
              Top Tier Technical Services is a Dubai-based technical maintenance and property
              services company. We work with villa owners, apartment residents, landlords,
              property managers and businesses who need dependable{" "}
              <Link href="/services/ac-maintenance-repair" className="font-semibold text-primary hover:underline">
                AC
              </Link>
              ,{" "}
              <Link href="/services/electrical" className="font-semibold text-primary hover:underline">
                electrical
              </Link>
              ,{" "}
              <Link href="/services/plumbing" className="font-semibold text-primary hover:underline">
                plumbing
              </Link>
              ,{" "}
              <Link href="/services/painting" className="font-semibold text-primary hover:underline">
                painting
              </Link>
              ,{" "}
              <Link href="/services/carpentry" className="font-semibold text-primary hover:underline">
                carpentry
              </Link>{" "}
              and general maintenance support.
            </p>
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
              Rather than juggling several different contractors for different trades, our
              customers rely on one team that can handle the full range of technical work a
              property needs — from a single repair to{" "}
              <Link href="/maintenance-contracts" className="font-semibold text-primary hover:underline">
                ongoing scheduled maintenance
              </Link>
              . Take a look at our{" "}
              <Link href="/services" className="font-semibold text-primary hover:underline">
                full list of services
              </Link>{" "}
              or browse{" "}
              <Link href="/projects" className="font-semibold text-primary hover:underline">
                recent projects
              </Link>{" "}
              across Dubai.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Our City"
            title="Proudly Serving All of Dubai"
            description="From desert communities to the Palm, Downtown and beyond — we maintain properties across every corner of Dubai."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {images.dubaiLandmarks.map((landmark) => (
              <div
                key={landmark.src}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card"
              >
                <Image
                  src={landmark.src}
                  alt={landmark.alt}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="How We Work" title="What You Can Expect From Us" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-card">
                <IconBox icon={value.icon} tone="primary" />
                <h3 className="text-base font-bold text-ink-900">{value.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Company Details</h2>
            <dl className="grid grid-cols-1 gap-3 text-sm text-ink-700 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-ink-900">Registered name</dt>
              <dd>{siteConfig.legalName}</dd>
              <dt className="font-semibold text-ink-900">Trade licence no.</dt>
              <dd>{siteConfig.tradeLicenceNumber}</dd>
              <dt className="font-semibold text-ink-900">Based in</dt>
              <dd>Dubai, United Arab Emirates</dd>
              <dt className="font-semibold text-ink-900">Phone &amp; WhatsApp</dt>
              <dd>
                <a href={siteConfig.phoneHref} className="font-semibold text-primary hover:underline">{siteConfig.phoneDisplay}</a>
              </dd>
              <dt className="font-semibold text-ink-900">Email</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary hover:underline">{siteConfig.email}</a>
              </dd>
              <dt className="font-semibold text-ink-900">Customer service hours</dt>
              <dd>{siteConfig.hours.map((h) => `${h.days}: ${h.time}`).join("; ")}</dd>
              <dt className="font-semibold text-ink-900">Google Business Profile</dt>
              <dd>
                <a href={siteConfig.googleBusinessProfileUrl} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">
                  See our profile and reviews on Google
                </a>
              </dd>
            </dl>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Our Specialist Brands</h2>
            <p className="text-base leading-relaxed text-ink-600">
              {siteConfig.legalName} also runs two specialist brands for customers who need a single trade:
            </p>
            <ul className="flex flex-col gap-3 text-base text-ink-700">
              <li>
                <a href="https://acexpertsdubai.com" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">AC Experts Dubai</a>{" "}
                — AC repair, servicing, cleaning and installation.
              </li>
              <li>
                <a href="https://rapidplumbersdubai.com" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">Rapid Plumbers Dubai</a>{" "}
                — emergency plumbing, leak repair and water heaters.
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <EmergencyCTA />
    </>
  );
}
