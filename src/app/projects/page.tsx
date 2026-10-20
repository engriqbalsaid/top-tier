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
            Projects / Our Work
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            A look at recent technical maintenance and repair work completed for villas,
            apartments and commercial properties across Dubai.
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
