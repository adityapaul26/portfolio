import type { ProjectItem } from "@/data/portfolio";

interface ProjectRowProps {
  project: ProjectItem;
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <li className="group -mx-3 rounded-sm border-l-2 border-transparent px-3 py-5 transition-colors duration-150 hover:border-[#89b4fa] hover:bg-[#161b22]/45">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h3 className="text-[15px] font-medium text-[#cdd6f4] transition-colors duration-150 group-hover:text-[#89b4fa]">
            {project.title}
          </h3>
          <span className="text-sm text-[#a6adc8]">{project.category}</span>
        </div>

        <div className="flex shrink-0 items-center gap-3 font-mono text-xs">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a6adc8] underline decoration-[#30363d] underline-offset-4 transition-colors duration-150 hover:text-[#89b4fa] hover:decoration-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#a6adc8]">
        {project.summary}
      </p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-[#21262d] bg-[#161b22]/50 px-2 py-0.5 font-mono text-[11px] text-[#a6adc8] transition-colors duration-150 group-hover:border-[#30363d]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}
