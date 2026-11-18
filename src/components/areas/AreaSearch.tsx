"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronRight, MapPin, Search } from "lucide-react";
import Link from "@/i18n/link";

export interface AreaCard {
  name: string;
  href: string;
  summary: string;
  image: string;
  keywords: string; // name, alias and communities, lower-cased, for the search
}

// Area list with a search box that filters as you type (by area, alias or community).
export function AreaSearch({
  areas,
  text,
}: {
  areas: AreaCard[];
  text: { label: string; placeholder: string; empty: string; count: string };
}) {
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? areas.filter((area) => area.keywords.includes(q)) : areas;
  }, [areas, query]);

  return (
    <div className="flex flex-col gap-8">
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
            onChange={(event) => setQuery(event.target.value)}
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
          {shown.map((area) => (
            <li key={area.href}>
              <Link
                href={area.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card-hover"
              >
                <span className="relative block aspect-[16/9] w-full overflow-hidden bg-ink-100">
                  <Image
                    src={area.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    quality={65}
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
    </div>
  );
}
