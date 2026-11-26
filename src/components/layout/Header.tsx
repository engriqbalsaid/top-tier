import Link from "@/i18n/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { DesktopServicesMenu } from "./DesktopServicesMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";
import { getLocalized } from "@/i18n/server";
import { groupServices } from "@/lib/service-groups";
import type { MenuGroup } from "./menu-types";

export async function Header() {
  const { locale, t } = await getLocalized();

  const primaryLinks = [
    { label: t("Home"), href: "/" },
    { label: t("About Us"), href: "/about" },
    { label: t("Areas"), href: "/areas" },
    { label: t("Projects"), href: "/projects" },
    { label: t("Maintenance Contracts"), href: "/maintenance-contracts" },
    { label: t("Blog"), href: "/blog" },
    { label: t("Contact Us"), href: "/contact" },
  ];

  // Localised service groups for the (client) menus, built here so the menus
  // don't ship the full services data to the browser.
  const menuGroups: MenuGroup[] = groupServices(services).map((group) => ({
    title: t(group.title),
    items: group.items.map((service) => ({
      slug: service.slug,
      label: t(service.shortTitle),
      icon: <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />,
    })),
  }));
  const menuText = {
    services: t("Services"),
    tradeServices: t("Trade Services"),
    propertyMaintenance: t("Property Maintenance"),
    viewAll: t("View all services"),
    menu: t("Menu"),
    openMenu: t("Open menu"),
    closeMenu: t("Close menu"),
    quote: t("Get a Free Quote"),
    mobileNav: t("Mobile"),
  };
  const switchLabel = locale === "ar" ? "Switch to English" : "التبديل إلى العربية";

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 py-2" aria-label={t("{name} home", { name: t(siteConfig.name) })}>
          <Image
            src="/brand/logo.png"
            alt={t(siteConfig.name)}
            width={166}
            height={121}
            // Above the fold, so not lazy, but low priority: otherwise React
            // preloads it and it competes with each page's hero (LCP) image.
            loading="eager"
            fetchPriority="low"
            className="h-14 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex lg:items-center lg:gap-0.5" aria-label={t("Primary")}>
          <Link
            href="/"
            className="rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap"
          >
            {primaryLinks[0].label}
          </Link>

          <DesktopServicesMenu groups={menuGroups} text={menuText} />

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
          <LanguageSwitcher ariaLabel={switchLabel} />
          <Button href="/contact" size="sm">
            {t("Get a Free Quote")}
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={siteConfig.phoneHref}
            aria-label={t("Call {name}", { name: t(siteConfig.name) })}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <LanguageSwitcher ariaLabel={switchLabel} />
          <MobileMenu primaryLinks={primaryLinks} groups={menuGroups} text={menuText} />
        </div>
      </Container>
    </header>
  );
}
