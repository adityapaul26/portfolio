"use client";

import { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectRow } from "./ProjectRow";

interface MoreProjectsProps {
  projects: ProjectItem[];
}

export function MoreProjects({ projects }: MoreProjectsProps) {
  const [expanded, setExpanded] = useState(false);

  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="pt-4">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="additional-projects-list"
        className="cursor-pointer font-mono text-xs text-[#a6adc8] transition-colors hover:text-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
      >
        {expanded
          ? "− hide additional projects"
          : `+ more projects (${projects.length})`}
      </button>

      {expanded && (
        <ul
          id="additional-projects-list"
          className="mt-3 divide-y divide-[#21262d] border-t border-b border-[#21262d]"
        >
          {projects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </ul>
      )}
    </div>
  );
}
