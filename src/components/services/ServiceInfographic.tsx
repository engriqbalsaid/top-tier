import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/types";

export function ServiceInfographic({ infographic }: { infographic: NonNullable<Service["infographic"]> }) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={infographic.eyebrow}
          title={infographic.title}
          description={infographic.description}
        />
        <figure className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
          <Image
            src={infographic.src}
            alt={infographic.alt}
            width={infographic.width}
            height={infographic.height}
            sizes="(min-width: 1024px) 896px, 100vw"
            className="h-auto w-full"
          />
        </figure>
      </Container>
    </section>
  );
}
