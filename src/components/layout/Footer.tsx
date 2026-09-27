import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { tradeServices } from "@/lib/services-data";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Maintenance Contracts", href: "/maintenance-contracts" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-200">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <div className="inline-flex w-fit rounded-xl bg-white p-3">
              <Image src="/brand/logo.png" alt={siteConfig.name} width={140} height={102} className="h-14 w-auto" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-300">
              {siteConfig.description}
            </p>
            <Button href="/contact" size="sm" className="w-fit">
              Get a Free Quote
            </Button>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Company</h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {tradeServices.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-ink-300 hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-ink-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Dubai, United Arab Emirates
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 hover:text-white break-all">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col gap-0.5">
                  {siteConfig.hours.map((h) => (
                    <span key={h.days}>
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-6 text-xs text-ink-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
