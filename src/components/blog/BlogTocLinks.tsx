"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

// In-page links that highlight the section currently being read.
export function BlogTocLinks({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className="flex flex-col gap-0.5 text-sm">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            // The active item keeps the same font weight (bold text would rewrap and shift the
            // sidebar while reading); it is marked by colour and a border on the start side.
            className={`block rounded-lg border-s-2 px-3 py-1.5 leading-snug transition-colors hover:bg-red-50 hover:text-primary ${
              active === item.id ? "border-primary bg-red-50 text-primary" : "border-transparent text-ink-700"
            }`}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
