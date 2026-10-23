"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

export function ProjectsGallery({
  projects,
  categories,
  text,
}: {
  projects: (Project & { alt: string })[];
  categories: string[];
  text: { all: string; gallery: string };
}) {
  // Categories are matched by their (localised) label; "" means all.
  const [active, setActive] = useState<string>("");
  const filtered = active === "" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-2">
        {["", ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`min-h-[40px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              active === category
                ? "border-primary bg-primary text-white"
                : "border-ink-200 text-ink-700 hover:border-primary hover:text-primary"
            }`}
          >
            {category === "" ? text.all : category}
          </button>
        ))}
      </div>
      <h2 className="sr-only">{text.gallery}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} alt={project.alt} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
