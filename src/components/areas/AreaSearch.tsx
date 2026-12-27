"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import Link from "@/i18n/link";

export interface AreaCard {
  name: string;
  href: string;
  summary: string;
  image: string;
  imageAlt: string;
  keywords: string; // name, alias and communities, lower-cased, for the search
}

// Area list with a search box that filters as you type (by area, alias or community),
// shown PAGE_SIZE at a time. Every card stays in the HTML (the others are hidden),
// so search engines still find a link to every area page.
const PAGE_SIZE = 12;
export function AreaSearch({
  areas,
  text,
}: {
  areas: AreaCard[];
  text: { label: string; placeholder: string; empty: string; count: string; pages: string; previous: string; next: string; page: string };
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? areas.filter((area) => area.keywords.includes(q)) : areas;
  }, [areas, query]);
  const pageCount = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = new Set(shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((area) => area.href));

  const goTo = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const pageButton = "flex h-11 min-w-11 items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors";

  return (
    <div ref={listRef} className="flex scroll-mt-28 flex-col gap-8">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-2">
        <label htmlFor="area-search" className="sr-only">
          {text.label}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            id="area-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder={text.placeholder}
            autoComplete="off"
            className="h-14 w-full rounded-full border border-ink-200 bg-white ps-12 pe-5 text-base text-ink-900 shadow-card outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <p className="text-center text-sm text-ink-500" aria-live="polite">
          {text.count.replace("{count}", String(shown.length))}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="text-center text-ink-600">{text.empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => (
            <li key={area.href} hidden={!visible.has(area.href)}>
              <Link
                href={area.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card-hover"
              >
                <span className="relative block aspect-[16/9] w-full overflow-hidden bg-ink-100">
                  <Image
                    src={area.image}
                    alt={area.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    quality={65}
                    // The first row is above the fold, and its first image is the page's LCP.
                    loading={index < 3 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-2 p-5">
                  <span className="flex items-center gap-2 text-lg font-extrabold text-ink-900 group-hover:text-primary">
                    <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    {area.name}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-600">{area.summary}</span>
                  <ChevronRight className="mt-auto h-5 w-5 self-end text-primary rtl:rotate-180" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {pageCount > 1 && (
        <nav aria-label={text.pages} className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            aria-label={text.previous}
            className={`${pageButton} border-ink-200 bg-white text-ink-700 hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40`}
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => goTo(number)}
              aria-current={number === current ? "page" : undefined}
              aria-label={text.page.replace("{page}", String(number))}
              className={`${pageButton} ${number === current ? "border-primary bg-primary text-white" : "border-ink-200 bg-white text-ink-700 hover:border-primary hover:text-primary"}`}
            >
              {number}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === pageCount}
            aria-label={text.next}
            className={`${pageButton} border-ink-200 bg-white text-ink-700 hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40`}
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
