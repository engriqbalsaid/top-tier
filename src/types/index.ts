import type { LucideIcon } from "lucide-react";

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface SubService {
  title: string;
  description: string;
  image: string;
}

// A dedicated page for one of a service's "Explore More" cards, served at
// /services/<parent>/<slug>.
export interface SubServicePage {
  parent: string;
  slug: string;
  // Must match the parent service's subServices[].title it belongs to.
  cardTitle: string;
  title: string;
  seoTitle?: string;
  metaDescription: string;
  tagline: string;
  // A short, direct answer to "what is this and who is it for", written to be
  // quoted by search and AI answer engines.
  quickAnswer: string;
  // Paragraphs may contain `[[anchor text|/href]]` markers (see rich-text.tsx).
  intro: string[];
  signs: string[];
  scope: { title: string; text: string }[];
  steps: ServiceProcessStep[];
  factors: string[];
  faqs: { question: string; answer: string }[];
  image: string;
  contentImage?: string;
  // Show contentImage in portrait (3:4) instead of the default 4:3 crop.
  contentImagePortrait?: boolean;
  // Slugs of other services worth linking to from this page.
  related: string[];
}

export interface Service {
  slug: string;
  category: "trade" | "property";
  title: string;
  shortTitle: string;
  // Search-tuned name for page <title>s when it differs from how people
  // search (e.g. "Painting Services" rather than "Painting Works").
  seoTitle?: string;
  // Title used only on the main /services/[slug] page (area pages keep seoTitle
  // so their longer titles stay within search result limits).
  pageSeoTitle?: string;
  // Full <title> for /services/[slug] when "{pageSeoTitle} in Dubai" is not the best title. Leave out
  // the brand: the layout appends " | Top Tier", so keep it to about 49 characters.
  metaTitle?: string;
  // Shorter name used in service+area page titles when seoTitle would push them past ~60 characters.
  areaSeoTitle?: string;
  tagline: string;
  ctaHeading: string;
  description: string;
  overview: string;
  icon: LucideIcon;
  image: string;
  heroImage: string;
  problems: string[];
  included: string[];
  benefits: { title: string; description: string; icon: LucideIcon }[];
  approach: string[];
  subServices: SubService[];
  process: ServiceProcessStep[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  metaDescription: string;
  // Optional structured guide rendered after the SEO section (H2 + H3 cards).
  guide?: {
    eyebrow: string;
    title: string;
    description?: string;
    items: { title: string; text: string }[];
  };
  // Optional full-width infographic rendered after the SEO section.
  infographic?: {
    eyebrow: string;
    title: string;
    description?: string;
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  seoSection: {
    title: string;
    // Paragraphs may contain `[[anchor text|/href]]` markers, rendered as
    // inline links by renderRichText — see src/lib/rich-text.tsx.
    paragraphs: string[];
  };
  // A 40 to 60 word direct answer shown first on the page, for search and
  // answer engines to quote.
  quickAnswer?: string;
  // Extra written sections after the Local Guide, each with an optional table.
  extraSections?: {
    title: string;
    paragraphs: string[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    // Icon cards shown after the paragraphs.
    points?: { title: string; text: string; icon: LucideIcon }[];
    // Our own photos shown beside the copy, with alt text.
    images?: { src: string; alt: string }[];
  }[];
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: string;
  serviceSlug: string;
  description: string;
  image: string;
}

export interface Testimonial {
  name: string;
  propertyType: string;
  location?: string;
  rating: number;
  review: string;
  // Jobs the reviewer names in the review itself (e.g. "painting"), used to show the most
  // relevant reviews first on service pages. Only tag what the review text says.
  topics?: string[];
  placeholder?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
