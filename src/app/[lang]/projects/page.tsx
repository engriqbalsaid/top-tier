import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { QuoteSection } from "@/components/home/QuoteSection";
import { projects as allProjects, projectCategories } from "@/lib/projects-data";
import { projectAlt } from "@/components/ui/ProjectCard";
import { getLocalized } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";
import { renderRichText } from "@/lib/rich-text";


export async function generateMetadata(props: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/projects",
    title: translate(lang, "Our Projects: Maintenance Work in Dubai"),
    description: translate(
      lang,
      "See examples of Top Tier maintenance, repair and renovation projects across Dubai villas, apartments and offices."
    ),
  });
}

export default async function ProjectsPage() {
  const { t, localize } = await getLocalized();
  const projects = localize(allProjects).map((project) => ({ ...project, alt: projectAlt(t, project) }));
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: t("Projects") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {t("Our Projects: Maintenance Work in Dubai")}
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            {t("A look at recent technical maintenance and repair work completed for villas, apartments and commercial properties across Dubai.")}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {renderRichText(t("The jobs below range from a single repair to work across several trades in one visit: pre-summer AC servicing, tracing a bathroom leak back to its source, electrical upgrades in older villas, repainting an apartment before a new tenant moves in and refitting small offices. Use the filters to see work by category, or open the matching service page — [[villa maintenance|/services/villa-maintenance]], [[apartment maintenance|/services/apartment-maintenance]], [[AC|/services/ac-maintenance-repair]], [[plumbing|/services/plumbing]] or [[renovation & fit-out|/services/renovation-fit-out]] — for what each service includes and the areas we cover."))}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {renderRichText(t("We also work in offices, shops and other business premises. See our [[commercial property maintenance|/services/commercial-maintenance]] service for what that covers."))}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {renderRichText(t("Short clips recorded on some of these jobs are on our [[job videos|/job-videos]] page."))}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {t("Whatever the size of the job, the approach is the same: we confirm the scope and price before starting, protect floors and furniture while we work, test the repair before we leave and clean up afterwards. Many of these jobs were booked as a single visit; others are part of an ongoing maintenance contract with scheduled visits through the year.")}
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectsGallery
            projects={projects}
            categories={localize(projectCategories)}
            text={{ all: t("All"), gallery: t("Project gallery") }}
          />
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
