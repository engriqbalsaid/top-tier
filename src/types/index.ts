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
  tagline: string;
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
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: string;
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
