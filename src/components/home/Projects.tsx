import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard, projectAlt } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { projects as allProjects } from "@/lib/projects-data";
import { getLocalized } from "@/i18n/server";

export async function Projects() {
  const { t, localize } = await getLocalized();
  const featured = localize(allProjects).slice(0, 4);

  return (
    <section className="py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("Our Work")}
          title={t("Recent Projects Across Dubai")}
          description={t("A look at recent maintenance and repair work completed for villas, apartments and commercial properties.")}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} alt={projectAlt(t, project)} priority={index === 0} />
          ))}
        </div>
        <div className="flex justify-center">
          <Button href="/projects" variant="outline" icon={ChevronRight}>
            {t("View All Projects")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
