import Link from "next/link";
import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Top Tier Technical Services",
  description:
    "Get in touch with Top Tier Technical Services for maintenance, repair and renovation enquiries in Dubai — by phone, WhatsApp or our online quote form.",
  alternates: { canonical: "/contact" },
};

const contactMethods = [
  {
    icon: Phone,
    label: "Call Us",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: siteConfig.whatsappHref(),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">Contact Top Tier Technical Services</h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            Reach us by phone, WhatsApp or the form below and we&apos;ll get back to you with a clear
            quotation.
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <method.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-400">
                    {method.label}
                  </span>
                  <span className="block break-words text-base font-bold text-ink-900">{method.value}</span>
                </span>
              </a>
            ))}

            <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-400">
                  Coverage Area
                </span>
                <span className="block text-base font-bold text-ink-900">Dubai, United Arab Emirates</span>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-400">
                  Working Hours
                </span>
                {siteConfig.hours.map((h) => (
                  <span key={h.days} className="block text-sm font-semibold text-ink-900">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <QuoteForm />
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">What Happens After You Get in Touch</h2>
            <p className="text-base leading-relaxed text-ink-600">
              We reply by phone or WhatsApp to understand the problem, confirm which service you need and
              agree a visit time that suits you. For most jobs we confirm the scope and price before any
              work starts, so there are no surprises on the day. If the job needs an inspection first, we
              tell you what we will check and how the quotation will be worked out.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">What to Include in Your Message</h2>
            <p className="text-base leading-relaxed text-ink-600">
              A short description of the problem, your area in Dubai and whether the property is a villa,
              apartment or office. A photo or short video of the AC unit, leak, socket or wall helps us
              bring the right parts and give a more accurate quote. If you have several small jobs, list
              them together so we can plan one visit instead of several.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">Urgent Problems</h2>
            <p className="text-base leading-relaxed text-ink-600">
              For a burst pipe, a major leak or an electrical fault, call us rather than using the form, and
              switch off the water or power at the main valve or breaker if it is safe to do so. On Sundays
              we handle emergency call-outs only; other enquiries are answered on the next working day.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-ink-900">Not Sure Which Service You Need?</h2>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            Browse our{" "}
            <Link href="/services" className="font-semibold text-primary hover:underline">full list of services</Link>{" "}
            — from{" "}
            <Link href="/services/ac-maintenance-repair" className="font-semibold text-primary hover:underline">AC maintenance &amp; repair</Link>{" "}
            and{" "}
            <Link href="/services/plumbing" className="font-semibold text-primary hover:underline">plumbing</Link>{" "}
            to{" "}
            <Link href="/services/villa-maintenance" className="font-semibold text-primary hover:underline">villa maintenance</Link>{" "}
            — or ask about an{" "}
            <Link href="/maintenance-contracts" className="font-semibold text-primary hover:underline">annual maintenance contract</Link>{" "}
            if you would like regular scheduled visits. You can also see examples of our{" "}
            <Link href="/projects" className="font-semibold text-primary hover:underline">recent projects</Link>{" "}
            or read more{" "}
            <Link href="/about" className="font-semibold text-primary hover:underline">about our company</Link>.
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            We work across Dubai, including Downtown Dubai, Dubai Marina, JBR, Business Bay, JLT, JVC, Al
            Barsha, Dubai Hills Estate, Arabian Ranches, Emirates Hills, The Springs &amp; The Meadows,
            Mirdif and Dubai Silicon Oasis. Landlords and property managers with several units can send one
            message listing every property, and we will plan the visits together.
          </p>
        </Container>
      </section>
    </>
  );
}
