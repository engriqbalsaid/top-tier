"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { localizePath, stripLocale, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/context";

interface LanguageSwitcherProps {
  className?: string;
  // Translated accessible label, e.g. "Switch to Arabic" (supplied by the server).
  ariaLabel: string;
}

// Swaps between the English and Arabic version of the *same* page. Uses the
// raw next/link so the target locale isn't overridden by the localising Link.
export function LanguageSwitcher({ className = "", ariaLabel }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname() ?? "/";
  const target: Locale = locale === "ar" ? "en" : "ar";
  const href = localizePath(stripLocale(pathname), target);

  return (
    <NextLink
      href={href}
      hrefLang={target === "ar" ? "ar-AE" : "en-AE"}
      lang={target}
      prefetch={false}
      aria-label={ariaLabel}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      {target === "ar" ? "العربية" : "English"}
    </NextLink>
  );
}
