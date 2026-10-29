"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

const INITIAL_COUNT = 4;
const LOAD_STEP = 4;

// Repeats every 4 images so the bento-style rhythm stays consistent as more
// images are appended via "Load More".
const SPAN_PATTERN = ["row-span-2", "row-span-1", "row-span-1", "row-span-2"];

export function ServiceGalleryClient({
  images,
  text,
}: {
  images: string[];
  text: {
    eyebrow: string;
    title: string;
    description: string;
    loadMore: string;
    fallbackAlt: string;
    alts: Record<string, string>;
    close: string;
    previous: string;
    next: string;
  };
}) {
  const [visibleCount, setVisibleCount] = useState(Math.min(INITIAL_COUNT, images.length));
  const [open, setOpen] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const total = images.length;

  const step = useCallback((delta: number) => setOpen((i) => (i === null ? i : (i + delta + total) % total)), [total]);

  useEffect(() => {
    if (open === null) return;
    const rtl = document.documentElement.dir === "rtl";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      else if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  if (images.length === 0) return null;

  const visibleImages = images.slice(0, visibleCount);
  const hasMore = visibleCount < images.length;

  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={text.eyebrow}
          title={text.title}
          description={text.description}
        />
        <div className="grid auto-rows-[120px] grid-flow-row-dense grid-cols-2 gap-4 sm:auto-rows-[150px] sm:grid-cols-4">
          {visibleImages.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(index)}
              aria-label={text.alts[src] ?? text.fallbackAlt}
              className={`group relative cursor-zoom-in overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${SPAN_PATTERN[index % SPAN_PATTERN.length]}`}
            >
              <Image
                src={src}
                alt={text.alts[src] ?? text.fallbackAlt}
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
        {hasMore && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="mx-auto"
            onClick={() => setVisibleCount((count) => Math.min(count + LOAD_STEP, images.length))}
          >
            {text.loadMore}
          </Button>
        )}
      </Container>
      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={text.alts[images[open]] ?? text.fallbackAlt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => {
            touchStart.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(dx) > 50) step((dx < 0 ? 1 : -1) * (document.documentElement.dir === "rtl" ? -1 : 1));
          }}
        >
          <div className="relative h-[80vh] w-[92vw] max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image
              key={images[open]}
              src={images[open]}
              alt={text.alts[images[open]] ?? text.fallbackAlt}
              fill
              sizes="92vw"
              quality={85}
              priority
              className="object-contain"
            />
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(null);
            }}
            aria-label={text.close}
            className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label={text.previous}
                className="absolute start-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:start-6"
              >
                <ChevronLeft className="h-7 w-7 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label={text.next}
                className="absolute end-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:end-6"
              >
                <ChevronRight className="h-7 w-7 rtl:rotate-180" aria-hidden="true" />
              </button>
              <p className="absolute inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white" dir="ltr">
                {open + 1} / {total}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
