import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const panels = [
  { label: "BEFORE", src: "/painting/before.jpg", alt: "Living room with a plain, dated wall before painting" },
  { label: "AFTER", src: "/painting/after.jpg", alt: "Same living room with a fresh sage green accent wall after painting" },
] as const;

export function PaintingBeforeAfter() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="See The Difference"
          title="What a Fresh Accent Wall Can Do"
          description="A simple colour change can completely transform a room. Here's an example of the kind of impact a professional repaint delivers."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {panels.map((panel) => (
            <figure
              key={panel.label}
              className="relative overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink-900/90 px-3 py-1 text-xs font-bold tracking-wide text-white">
                {panel.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mx-auto max-w-2xl text-center text-xs text-ink-400">
          Illustrative colour-transformation example, not a specific client project.
        </p>
      </Container>
    </section>
  );
}
