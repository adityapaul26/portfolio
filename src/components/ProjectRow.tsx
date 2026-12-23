import type { ProjectItem } from "@/data/portfolio";

interface ProjectRowProps {
  project: ProjectItem;
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <li className="group -mx-3 rounded-sm border-l-2 border-transparent px-3 py-5 transition-colors duration-150 hover:border-accent hover:bg-surface/45">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h3 className="text-[15px] font-medium text-ink transition-colors duration-150 group-hover:text-accent">
            {project.title}
          </h3>
          <span className="text-sm text-muted">{project.category}</span>
        </div>

        {project.links.length > 0 && (
          <div className="flex shrink-0 items-center gap-3 font-mono text-xs">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-line bg-surface/50 px-2 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 group-hover:border-line-strong"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}
