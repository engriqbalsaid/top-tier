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
  placeholder?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
