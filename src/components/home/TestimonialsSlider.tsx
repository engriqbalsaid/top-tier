"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/i18n/context";

export interface SliderReview {
  name: string;
  rating: number;
  review: string;
  // Second line under the name, e.g. "Google review · Local Guide".
  meta: string;
  ratingLabel: string;
}

interface Props {
  reviews: SliderReview[];
  text: { previous: string; next: string; readMore: string; showLess: string; google: string };
}

// Google-style avatar colours, picked from the reviewer's name so each one stays the same.
const AVATAR_COLOURS = ["#1a73e8", "#d93025", "#188038", "#e37400", "#9334e6", "#00897b", "#c5221f", "#3949ab"];
function avatarColour(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

// Reviews longer than this (or with more than four lines) get a "Read more" toggle;
// the full text is always in the HTML.
const LONG_REVIEW = 220;

export function GoogleG({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            fill={i < rating ? "#FBBC04" : "#E0E0E0"}
            d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7 2 9.3l5.4 4.7-1.6 7z"
          />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSlider({ reviews, text }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rtl = useLocale() === "ar";
  const [open, setOpen] = useState<Set<number>>(new Set());

  function scrollByCard(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: (rtl ? -direction : direction) * step, behavior: "smooth" });
  }

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  const arrow =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-card transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className="flex flex-col gap-5">
      {/* scroll-px-5 matches px-5, so the first card already sits on a snap point when the page
         loads. Without it the browser snapped the row 20px on load, and that load-time scroll
         stopped Chrome from recording Largest Contentful Paint on every page with this row
         (Lighthouse NO_LCP). */}
      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {reviews.map((r, i) => {
          const long = r.review.length > LONG_REVIEW || r.review.split("\n").length > 4;
          const expanded = open.has(i);
          return (
            <figure
              key={r.name}
              className="flex w-[85%] shrink-0 snap-start flex-col gap-3 rounded-xl border border-ink-100 bg-white p-5 shadow-card sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <figcaption className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-medium text-white"
                  style={{ backgroundColor: avatarColour(r.name) }}
                  aria-hidden="true"
                >
                  {r.name.trim().charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink-900">{r.name}</span>
                  <span className="block truncate text-xs text-ink-500">{r.meta}</span>
                </span>
                <span title={text.google}>
                  <GoogleG />
                </span>
              </figcaption>
              <Stars rating={r.rating} label={r.ratingLabel} />
              <blockquote
                className={`whitespace-pre-line text-sm leading-relaxed text-ink-700 ${long && !expanded ? "line-clamp-5" : ""}`}
              >
                {r.review}
              </blockquote>
              {long && (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={expanded}
                  className="self-start text-sm font-medium text-[#1a73e8] hover:underline"
                >
                  {expanded ? text.showLess : text.readMore}
                </button>
              )}
            </figure>
          );
        })}
      </div>
      <div className="flex justify-center gap-3">
        <button type="button" onClick={() => scrollByCard(-1)} aria-label={text.previous} className={arrow}>
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scrollByCard(1)} aria-label={text.next} className={arrow}>
          <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
