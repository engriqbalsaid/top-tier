import Link from "next/link";
import type { ReactNode } from "react";

// Parses `[[anchor text|/href]]` markers inside a plain string into inline
// <Link> elements, so long-form copy in services-data.ts can carry internal
// links without every consumer needing its own JSX-aware content shape.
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
    nodes.push(
      <Link key={key++} href={href} className="font-semibold text-primary hover:underline">
        {label}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}
