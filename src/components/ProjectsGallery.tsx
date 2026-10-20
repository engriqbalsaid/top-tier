"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

export function ProjectsGallery({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((category) => (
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
            {category}
          </button>
        ))}
      </div>
      <h2 className="sr-only">Project gallery</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
