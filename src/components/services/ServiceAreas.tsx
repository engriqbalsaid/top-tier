import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAreasForService } from "@/lib/dubai-areas";

export function ServiceAreas({ slug, shortTitle }: { slug: string; shortTitle: string }) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Coverage"
          title={`Where We Provide ${shortTitle} in Dubai`}
          description="Our technicians cover villas, apartments and commercial properties across Dubai, including:"
        />
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {getAreasForService(slug).map((area) => (
            <Link
              key={area.slug}
              href={`/services/${slug}/${area.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-primary hover:text-primary"
            >
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              {shortTitle} in {area.name}
            </Link>
          ))}
        </div>
        <p className="mx-auto max-w-2xl text-center text-sm text-ink-500">
          Don&apos;t see your area listed?{" "}
          <Link href="/contact" className="font-semibold text-primary hover:underline">
            Contact us
          </Link>{" "}
          to confirm coverage for your location.
        </p>
      </Container>
    </section>
  );
}
