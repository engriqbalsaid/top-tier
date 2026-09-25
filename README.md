# Top Tier Technical Services — Website

Marketing website for Top Tier Technical Services LLC, a Dubai-based technical maintenance and
property services company. Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                    Routes (App Router). Each folder is a URL segment.
    services/[slug]/      Dynamic service detail pages, generated from src/lib/services-data.ts
    sitemap.ts, robots.ts SEO file conventions
  components/
    layout/                Header, Footer, MobileMenu, WhatsApp floating button
    ui/                     Reusable primitives: Button, ServiceCard, ProjectCard, Accordion, etc.
    home/                   Homepage sections
    services/               Service detail page sections
    forms/                  QuoteForm (client component)
  lib/
    site-config.ts          Single source of truth for phone/WhatsApp/email/hours — edit here only
    services-data.ts        All service content (used to generate cards + detail pages)
    projects-data.ts        Project gallery data
    testimonials-data.ts    PLACEHOLDER reviews — replace with real customer feedback before launch
    faq-data.ts             Homepage FAQ content
    images.ts               Centralized image URLs
  types/                    Shared TypeScript types
```

## Updating contact info

Phone, WhatsApp number, email and working hours are centralized in
[`src/lib/site-config.ts`](src/lib/site-config.ts). Nothing else should hardcode these values.

## Adding or editing a service

Edit the `services` array in [`src/lib/services-data.ts`](src/lib/services-data.ts). Each entry
automatically gets a card on the homepage/services page and its own SEO-friendly page at
`/services/<slug>` (via `generateStaticParams`) — no new files needed.

## Before launch

- Replace the placeholder testimonials in `src/lib/testimonials-data.ts` with real reviews.
- Confirm `src/lib/site-config.ts` contact details are final.
- Replace stock photography in `src/lib/images.ts` with the client's own photos if available.
- Update `metadataBase`/`url` in `src/lib/site-config.ts` if the production domain changes.

## Build

```bash
npm run build
npm run lint
```
