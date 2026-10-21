import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { QuoteSection } from "@/components/home/QuoteSection";
import { projects, projectCategories } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Our Projects: Maintenance & Renovation Work in Dubai",
  description:
    "Recent maintenance, repair and renovation projects by Top Tier Technical Services across Dubai villas, apartments and commercial properties.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Projects" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Our Projects: Maintenance Work in Dubai
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            A look at recent technical maintenance and repair work completed for villas,
            apartments and commercial properties across Dubai.
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            The jobs below range from a single repair to work across several trades in one visit:
            pre-summer AC servicing, tracing a bathroom leak back to its source, electrical upgrades in
            older villas, repainting an apartment before a new tenant moves in and refitting small offices.
            Use the filters to see work by category, or open the matching service page —{" "}
            <Link href="/services/villa-maintenance" className="font-semibold text-primary hover:underline">villa maintenance</Link>,{" "}
            <Link href="/services/apartment-maintenance" className="font-semibold text-primary hover:underline">apartment maintenance</Link>,{" "}
            <Link href="/services/ac-maintenance-repair" className="font-semibold text-primary hover:underline">AC</Link>,{" "}
            <Link href="/services/plumbing" className="font-semibold text-primary hover:underline">plumbing</Link> or{" "}
            <Link href="/services/renovation-fit-out" className="font-semibold text-primary hover:underline">renovation &amp; fit-out</Link>{" "}
            — for what each service includes and the areas we cover.
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            Whatever the size of the job, the approach is the same: we confirm the scope and price before
            starting, protect floors and furniture while we work, test the repair before we leave and
            clean up afterwards. Many of these jobs were booked as a single visit; others are part of an
            ongoing maintenance contract with scheduled visits through the year.
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectsGallery projects={projects} categories={projectCategories} />
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
