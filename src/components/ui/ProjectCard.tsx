import Image from "next/image";
import Link from "@/i18n/link";
import { MapPin } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "./Badge";

// Alt text for a (already localised) project. `t` comes from the server caller,
// since this card is also rendered inside a client-side filter gallery.
export function projectAlt(t: (text: string, params?: Record<string, string | number>) => string, project: Project) {
  return t("{title} — {category} project in {location}", {
    title: project.title,
    category: project.category,
    location: project.location,
  });
}

export function ProjectCard({ project, alt, priority = false }: { project: Project; alt?: string; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-100">
        <Image
          src={project.image}
          alt={alt ?? `${project.title} — ${project.category} project in ${project.location}`}
          fill
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Link href={`/services/${project.serviceSlug}`} className="absolute start-3 top-3">
          <Badge tone="dark">{project.category}</Badge>
        </Link>
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="text-base font-bold text-ink-900">
          <Link href={`/services/${project.serviceSlug}`} className="hover:text-primary">
            {project.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
          <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          {project.location}
        </p>
        <p className="text-sm leading-relaxed text-ink-600">{project.description}</p>
      </div>
    </article>
  );
}
