"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { localizePath } from "./config";
import { useLocale } from "./context";

// Drop-in replacement for next/link that keeps internal links inside the
// visitor's language (English keeps bare URLs, Arabic gets /ar).
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const locale = useLocale();
  const localised = typeof href === "string" ? localizePath(href, locale) : href;
  return <NextLink href={localised} {...props} />;
}
