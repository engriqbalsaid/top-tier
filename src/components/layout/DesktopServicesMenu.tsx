"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import { Caret } from "@/components/ui/Caret";
import { Container } from "@/components/ui/Container";
import { services } from "@/lib/services-data";
import { groupServices } from "@/lib/service-groups";

interface DesktopServicesMenuProps {
  labels: Record<string, string>;
  // Translated group titles, in the same order as serviceGroups.
  groupTitles: string[];
  text: { services: string; viewAll: string };
}

// Full-width mega menu: services in labelled sections across the page width.
// The panel hangs from the (sticky) header, so it spans the whole viewport.
export function DesktopServicesMenu({ labels, groupTitles, text }: DesktopServicesMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const groups = groupServices(services);

  return (
    // Full header height, so the pointer never leaves the hover area on its way
    // from the "Services" label down to the panel.
    <div
      ref={containerRef}
      className="flex h-20 items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-ink-700 hover:text-primary whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {text.services}
        <Caret
          className={`h-2.5 w-2.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 pt-0">
          <div className="max-h-[calc(100vh-6rem)] overflow-y-auto border-y border-ink-100 bg-white shadow-card-hover">
            <Container className="py-8">
              <div className="grid grid-cols-3 gap-x-8 gap-y-8 xl:grid-cols-6">
                {groups.map((group, index) => (
                  <div key={group.title}>
                    <p className="mb-3 border-b border-ink-100 pb-2 text-xs font-bold uppercase tracking-wide text-primary">
                      {groupTitles[index] ?? group.title}
                    </p>
                    <ul className="flex flex-col gap-0.5">
                      {group.items.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-700 hover:bg-red-50 hover:text-primary"
                          >
                            <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            {labels[service.slug] ?? service.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-ink-100 pt-5">
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800"
                >
                  {text.viewAll}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </div>
        </div>
      )}
    </div>
  );
}
