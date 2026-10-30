import Link from "@/i18n/link";
import type { ReactNode } from "react";
import { blogPosts, isPublished } from "@/lib/blog-data";

// Parses `[[anchor text|/href]]` markers inside a plain string into inline
// <Link> elements, so long-form copy in services-data.ts can carry internal
// links without every consumer needing its own JSX-aware content shape.
// Absolute http(s) hrefs (our sister brands) open in a new tab. A link to a blog
// article that is not published yet (or does not exist) is shown as plain text,
// so scheduled articles can be linked in advance without sending visitors and
// crawlers to a 404; the link appears when the article goes live.
const LINK_PATTERN = /\[\[(.+?)\|(.+?)\]\]/g;

function isUnpublishedBlogLink(href: string) {
  const slug = href.startsWith("/blog/") ? href.slice("/blog/".length).split(/[?#]/)[0] : "";
  if (!slug) return false;
  const post = blogPosts.find((candidate) => candidate.slug === slug);
  return !post || !isPublished(post);
}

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
    if (isUnpublishedBlogLink(href)) {
      nodes.push(label);
      lastIndex = match.index + match[0].length;
      continue;
    }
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
