import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { DesktopServicesMenu } from "./DesktopServicesMenu";
import { siteConfig } from "@/lib/site-config";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Maintenance Contracts", href: "/maintenance-contracts" },
  { label: "Blog", href: "/blog" },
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

          <DesktopServicesMenu />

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
