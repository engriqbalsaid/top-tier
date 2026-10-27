import Link from "@/i18n/link";
import type { ReactNode } from "react";

// Parses `[[anchor text|/href]]` markers inside a plain string into inline
// <Link> elements, so long-form copy in services-data.ts can carry internal
// links without every consumer needing its own JSX-aware content shape.
// Absolute http(s) hrefs (our sister brands) open in a new tab.
const LINK_PATTERN = /\[\[(.+?)\|(.+?)\]\]/g;

export function renderRichText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    const className = "font-semibold text-primary hover:underline";
    nodes.push(
      href.startsWith("http") ? (
        <a key={key++} href={href} target="_blank" rel="noopener" className={className}>
          {label}
        </a>
      ) : (
        <Link key={key++} href={href} className={className}>
          {label}
        </Link>
      )
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

// Plain-text version of a string that may carry `[[anchor|/href]]` markers,
// for places that cannot render links (structured data, meta descriptions).
export function stripRichText(text: string): string {
  return text.replace(LINK_PATTERN, (_match, label: string) => label);
}
