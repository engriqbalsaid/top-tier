import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { siteConfig } from "@/lib/site-config";
import { tradeServices, propertyServices } from "@/lib/services-data";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Maintenance Contracts", href: "/maintenance-contracts" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 py-2" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/brand/logo.png"
            alt={siteConfig.name}
            width={166}
            height={121}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex lg:items-center lg:gap-0.5" aria-label="Primary">
          <Link
            href="/"
            className="rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap"
          >
            Home
          </Link>

          <div className="group relative">
            <button
              className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              aria-haspopup="true"
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-20 w-[min(640px,90vw)] pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-6 rounded-2xl border border-ink-100 bg-white p-6 shadow-card-hover">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-400">Trade Services</p>
                  <ul className="flex flex-col gap-1">
                    {tradeServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-red-50 hover:text-primary"
                        >
                          <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {service.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-400">Property Maintenance</p>
                  <ul className="flex flex-col gap-1">
                    {propertyServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-red-50 hover:text-primary"
                        >
                          <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {service.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="mt-3 flex items-center gap-1.5 rounded-lg bg-ink-900 px-2.5 py-2 text-sm font-semibold text-white hover:bg-ink-800"
                  >
                    View all services
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {primaryLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" size="sm">
            Get a Free Quote
          </Button>
        </div>

        <MobileMenu primaryLinks={primaryLinks} />
      </Container>
    </header>
  );
}
