"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/i18n/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { SubService } from "@/types";
import { useLocale } from "@/i18n/context";

interface ServiceSubServicesProps {
  shortTitle: string;
  subServices: SubService[];
  // Page each card's title links to, or undefined while that page does not exist.
  hrefs: (string | undefined)[];
  text: { eyebrow: string; title: string; previous: string; next: string; getQuote: string; getQuoteFor: string[]; learnMore: string[]; imageAlts: string[] };
}

export function ServiceSubServicesCarousel({ subServices, hrefs, text }: ServiceSubServicesProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rtl = useLocale() === "ar";

  function scrollByAmount(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: (rtl ? -direction : direction) * Math.min(340, el.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {text.eyebrow}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              {text.title}
            </h2>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label={text.previous}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label={text.next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* scroll-px-5 matches px-5, so the first card already sits on a snap point when the page
           loads. Without it the browser snapped the row 20px on load, and that load-time scroll
           stopped Chrome from recording Largest Contentful Paint on every page with this row
           (Lighthouse NO_LCP). */}
        <div
          ref={scrollerRef}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-5 px-5 sm:mx-0 sm:scroll-px-0 sm:px-0"
        >
          {subServices.map((sub, subIndex) => (
            <article
              key={sub.title}
              className="group flex w-[260px] shrink-0 snap-start flex-col rounded-2xl border border-ink-100 bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-card-hover sm:w-[280px] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-ink-100">
                <Image
                  src={sub.image}
                  alt={text.imageAlts[subIndex]}
                  fill
                  sizes="(min-width: 1024px) 25vw, 280px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-2 pb-2 pt-4">
                <h3 className="text-lg font-bold text-ink-900">
                  {hrefs[subIndex] ? (
                    <Link href={hrefs[subIndex]} className="hover:text-primary">
                      {sub.title}
                    </Link>
                  ) : (
                    sub.title
                  )}
                </h3>
                <p className="text-sm leading-relaxed text-ink-600">{sub.description}</p>
                <Link
                  href={hrefs[subIndex] ?? "#quote"}
                  className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary"
                >
                  {hrefs[subIndex] ? text.learnMore[subIndex] : text.getQuoteFor[subIndex]}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
