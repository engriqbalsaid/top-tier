"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { imageAlts } from "@/lib/images";

const INITIAL_COUNT = 4;
const LOAD_STEP = 4;

// Repeats every 4 images so the bento-style rhythm stays consistent as more
// images are appended via "Load More".
const SPAN_PATTERN = ["row-span-2", "row-span-1", "row-span-1", "row-span-2"];

export function ServiceGallery({
  images,
  shortTitle,
}: {
  images: string[];
  shortTitle: string;
}) {
  const [visibleCount, setVisibleCount] = useState(Math.min(INITIAL_COUNT, images.length));

  if (images.length === 0) return null;

  const visibleImages = images.slice(0, visibleCount);
  const hasMore = visibleCount < images.length;

  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Our Work"
          title="Our Work Speaks for Itself"
          description={`A glimpse of completed ${shortTitle.toLowerCase()} projects that reflect quality, precision and craftsmanship.`}
        />
        <div className="grid auto-rows-[120px] grid-flow-row-dense grid-cols-2 gap-4 sm:auto-rows-[150px] sm:grid-cols-4">
          {visibleImages.map((src, index) => (
            <div
              key={src}
              className={`relative overflow-hidden rounded-2xl ${SPAN_PATTERN[index % SPAN_PATTERN.length]}`}
            >
              <Image
                src={src}
                alt={imageAlts[src] ?? `${shortTitle} project in Dubai`}
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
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
            Load More
          </Button>
        )}
      </Container>
    </section>
  );
}
