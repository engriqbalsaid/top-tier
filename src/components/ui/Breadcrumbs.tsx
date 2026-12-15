import Link from "@/i18n/link";
import { ChevronRight, Home } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";
import { localizePath } from "@/i18n/config";

export interface Crumb {
  label: string;
  href?: string;
}

const toneClasses = {
  light: {
    base: "text-ink-500",
    chevron: "text-ink-300",
    link: "hover:text-primary",
    current: "text-ink-800",
  },
  dark: {
    base: "text-ink-300",
    chevron: "text-white/30",
    link: "text-ink-200 hover:text-white",
    current: "text-white",
  },
} as const;

export async function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: keyof typeof toneClasses;
}) {
  const classes = toneClasses[tone];
  const { locale, t } = await getLocalized();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: t("Home"), href: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? `${siteConfig.url}${localizePath(item.href, locale)}` : undefined,
    })),
  };

  return (
    <nav aria-label={t("Breadcrumb")} className={`flex items-center gap-1.5 text-sm ${classes.base}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Link href="/" className={`-m-2.5 flex items-center gap-1 p-2.5 ${classes.link}`}>
        <Home className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">{t("Home")}</span>
      </Link>
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className={`h-3.5 w-3.5 ${classes.chevron}`} aria-hidden="true" />
          {item.href && index !== items.length - 1 ? (
            <Link href={item.href} className={`-my-2 inline-block py-2 ${classes.link}`}>
              {item.label}
            </Link>
          ) : (
            <span className={`font-medium ${classes.current}`} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
