import Link from "@/i18n/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { tradeServices, getServiceBySlug } from "@/lib/services-data";
import { getT } from "@/i18n/server";
import { tx } from "@/i18n/translate";

const sisterBrands = [
  { label: tx("AC Experts Dubai"), description: tx("AC repair & servicing"), href: "https://acexpertsdubai.com" },
  { label: tx("Rapid Plumbers Dubai"), description: tx("Plumbers & water heaters"), href: "https://rapidplumbersdubai.com" },
];

const companyLinks = [
  { label: tx("About Us"), href: "/about" },
  { label: tx("Our Services"), href: "/services" },
  { label: tx("Areas We Cover"), href: "/areas" },
  { label: tx("Projects"), href: "/projects" },
  { label: tx("Maintenance Contracts"), href: "/maintenance-contracts" },
  { label: tx("Blog"), href: "/blog" },
  { label: tx("Contact"), href: "/contact" },
];

// Service pages that are not in the trade list above but should be reachable
// from every page (and from the homepage HTML) so Google can discover them.
const extraFooterServices = [
  "handyman",
  "leak-detection",
  "water-heater",
  "drain-cleaning",
  "move-in-move-out-maintenance",
  "deep-cleaning",
  "property-maintenance",
]
  .map((slug) => getServiceBySlug(slug))
  .filter((service): service is NonNullable<ReturnType<typeof getServiceBySlug>> => Boolean(service));

export async function Footer() {
  const t = await getT();
  return (
    <footer className="bg-ink-900 text-ink-200">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <div className="inline-flex w-fit rounded-xl bg-white p-3">
              <Image src="/brand/logo.png" alt={t(siteConfig.name)} width={140} height={102} className="h-14 w-auto" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-300">
              {t(siteConfig.description)}
            </p>
            <Button href="/contact" size="sm" className="w-fit">
              {t("Get a Free Quote")}
            </Button>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Top Tier Technical Services on Facebook")}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Top Tier Technical Services on Instagram")}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t("Company")}</h2>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-ink-300 hover:text-white">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mb-4 mt-8 text-sm font-bold uppercase tracking-wide text-white">{t("Our Specialist Brands")}</h2>
            <ul className="flex flex-col gap-2.5">
              {sisterBrands.map((brand) => (
                <li key={brand.href}>
                  <a href={brand.href} target="_blank" rel="noopener" className="inline-block py-1 text-sm text-ink-300 hover:text-white">
                    {t(brand.label)}
                    <span className="block text-xs text-ink-400">{t(brand.description)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t("Services")}</h2>
            <ul className="flex flex-col gap-2.5">
              {[...tradeServices.slice(0, 6), ...extraFooterServices].map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block py-1 text-sm text-ink-300 hover:text-white"
                  >
                    {t(service.shortTitle)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t("Customer Service")}</h2>
            <ul className="flex flex-col gap-3 text-sm text-ink-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {t(siteConfig.address.full)}
              </li>
              <li>
                {/* 44px-high tap targets for phone and WhatsApp */}
                <a href={siteConfig.phoneHref} className="-my-2 flex min-h-11 items-center gap-2.5 hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span dir="ltr">{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-2 flex min-h-11 items-center gap-2.5 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {t("WhatsApp Us")}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 hover:text-white break-all">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span dir="ltr">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col gap-0.5">
                  {siteConfig.hours.map((h) => (
                    <span key={h.days}>
                      {t(h.days)}: {t(h.time)}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-6 pb-28 text-xs text-ink-400 sm:flex-row sm:pb-0">
          <p>
            {t("© {year} {name} · Trade licence no. {licence} · Established {established}. All rights reserved.", { year: new Date().getFullYear(), name: t(siteConfig.legalName), licence: siteConfig.tradeLicenceNumber, established: t(siteConfig.establishedLabel) })}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="inline-block py-2 hover:text-white">
              {t("Privacy Policy")}
            </Link>
            <Link href="/terms" className="inline-block py-2 hover:text-white">
              {t("Terms & Conditions")}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
