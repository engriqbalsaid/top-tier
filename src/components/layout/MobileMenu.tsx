"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "@/i18n/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Caret } from "@/components/ui/Caret";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/services-data";
import { groupServices } from "@/lib/service-groups";

interface MobileMenuProps {
  primaryLinks: { label: string; href: string }[];
  labels: Record<string, string>;
  groupTitles: string[];
  text: { services: string; viewAll: string; menu: string; openMenu: string; closeMenu: string; quote: string; mobileNav: string };
}

export function MobileMenu({ primaryLinks, labels, groupTitles, text }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 items-center justify-center rounded-lg text-ink-900 hover:bg-ink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={text.openMenu}
        aria-expanded={open}
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {open && createPortal(
        <div className="fixed inset-0 z-[60] flex">
          <div
            className="absolute inset-0 bg-ink-950/50"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="relative ms-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <span className="text-base font-bold text-ink-900">{text.menu}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-900 hover:bg-ink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                aria-label={text.closeMenu}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label={text.mobileNav}>
              {primaryLinks.slice(0, 1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[44px] rounded-lg px-3 py-3 text-base font-semibold text-ink-800 hover:bg-ink-50"
                >
                  {link.label}
                </Link>
              ))}

              <div>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-3 text-base font-semibold text-ink-800 hover:bg-ink-50"
                  aria-expanded={servicesOpen}
                >
                  {text.services}
                  <Caret
                    className={`h-3 w-3 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {servicesOpen && (
                  <div className="ms-2 flex flex-col gap-0.5 border-s-2 border-red-100 ps-3">
                    {groupServices(services).map((group, index) => (
                      <div key={group.title} className="flex flex-col gap-0.5">
                        <p className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-primary">
                          {groupTitles[index] ?? group.title}
                        </p>
                        {group.items.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="min-h-[44px] rounded-lg px-3 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50 hover:text-primary flex items-center"
                          >
                            {labels[service.slug] ?? service.shortTitle}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <Link
                      href="/services"
                      className="min-h-[44px] rounded-lg px-3 py-2.5 text-sm font-bold text-primary flex items-center"
                    >
                      {text.viewAll}
                    </Link>
                  </div>
                )}
              </div>

              {primaryLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[44px] rounded-lg px-3 py-3 text-base font-semibold text-ink-800 hover:bg-ink-50"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-ink-100 p-4">
              <Button href="/contact" className="w-full">
                {text.quote}
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
