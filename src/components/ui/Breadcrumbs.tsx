import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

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

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: keyof typeof toneClasses;
}) {
  const classes = toneClasses[tone];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? `${siteConfig.url}${item.href}` : undefined,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-sm ${classes.base}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Link href="/" className={`flex items-center gap-1 ${classes.link}`} aria-label="Home">
        <Home className="h-4 w-4" aria-hidden="true" />
      </Link>
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className={`h-3.5 w-3.5 ${classes.chevron}`} aria-hidden="true" />
          {item.href && index !== items.length - 1 ? (
            <Link href={item.href} className={classes.link}>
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
