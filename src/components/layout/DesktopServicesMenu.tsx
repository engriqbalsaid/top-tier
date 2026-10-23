"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import { Caret } from "@/components/ui/Caret";
import { tradeServices, propertyServices } from "@/lib/services-data";

interface DesktopServicesMenuProps {
  labels: Record<string, string>;
  text: { services: string; tradeServices: string; propertyMaintenance: string; viewAll: string };
}

export function DesktopServicesMenu({ labels, text }: DesktopServicesMenuProps) {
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

  return (
    <div
      ref={containerRef}
      className="relative"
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
        <div className="absolute start-0 top-full z-20 w-[min(640px,90vw)] pt-3">
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-ink-100 bg-white p-6 shadow-card-hover">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-400">{text.tradeServices}</p>
              <ul className="flex flex-col gap-1">
                {tradeServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-red-50 hover:text-primary"
                    >
                      <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {labels[service.slug] ?? service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-400">{text.propertyMaintenance}</p>
              <ul className="flex flex-col gap-1">
                {propertyServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-red-50 hover:text-primary"
                    >
                      <service.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {labels[service.slug] ?? service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center gap-1.5 rounded-lg bg-ink-900 px-2.5 py-2 text-sm font-semibold text-white hover:bg-ink-800"
              >
                {text.viewAll}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
