"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type ServiceBrowserItem = { slug: string; searchText: string; card: ReactNode };
export type ServiceBrowserGroup = { id: string; eyebrow: string; title: string; items: ServiceBrowserItem[] };

type Labels = { label: string; placeholder: string; clear: string; empty: string; result: string; results: string };

const normalise = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export function ServicesBrowser({ groups, labels }: { groups: ServiceBrowserGroup[]; labels: Labels }) {
  const [query, setQuery] = useState("");
  const normalisedQuery = normalise(query);

  const visible = useMemo(() => {
    const terms = normalisedQuery.split(" ").filter(Boolean);
    return groups.map((group) => ({
      ...group,
      items: terms.length ? group.items.filter((item) => terms.every((term) => normalise(item.searchText).includes(term))) : group.items,
    }));
  }, [groups, normalisedQuery]);
  const total = visible.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="flex flex-col gap-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2">
        <label htmlFor="service-search" className="sr-only">
          {labels.label}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.placeholder}
            autoComplete="off"
            className="h-14 w-full rounded-2xl border border-ink-100 bg-white ps-12 pe-12 text-base text-ink-900 shadow-card outline-none transition placeholder:text-ink-400 focus:border-primary focus:ring-2 focus:ring-primary/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={labels.clear}
              className="absolute end-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {normalisedQuery ? (total === 1 ? labels.result : labels.results.replace("{count}", String(total))) : ""}
        </p>
      </div>

      {total === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink-200 bg-surface px-6 py-12 text-center text-base text-ink-600">{labels.empty}</p>
      ) : (
        visible.map((group) =>
          group.items.length ? (
            <div key={group.id} className="flex flex-col gap-8">
              <SectionHeading align="left" eyebrow={group.eyebrow} title={group.title} />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((item) => (
                  <div key={item.slug} className="flex">
                    <div className="flex w-full flex-col [&>a]:flex-1">{item.card}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null
        )
      )}
    </div>
  );
}
