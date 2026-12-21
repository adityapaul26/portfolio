import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MoreProjects } from "@/components/MoreProjects";
import { NowPlayingBox } from "@/components/NowPlayingBox";
import { ProjectRow } from "@/components/ProjectRow";
import {
  CORE_PROJECTS,
  EXPERIENCES,
  FOOTER_LINKS,
  INTRO_BIO,
  INTRO_LINKS,
  MORE_PROJECTS,
  NAV_LINKS,
  STACK_ROWS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:py-16">
      <header className="space-y-8 border-b border-[#21262d] pb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-display text-4xl font-normal leading-none tracking-tight sm:text-5xl">
              <a
                href="#"
                className="text-[#cdd6f4] transition-colors hover:text-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
              >
                Aditya Paul
              </a>
            </h1>
            <span className="font-mono text-sm text-[#a6adc8] sm:text-base">
              @adityapaul26
            </span>
          </div>

          <nav aria-label="Primary" className="flex flex-wrap items-center gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs text-[#a6adc8] transition-colors hover:text-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-5">
          <p className="text-[15px] leading-relaxed text-[#cdd6f4]">
            {INTRO_BIO}
          </p>

          <ul
            aria-label="Social and contact links"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs"
          >
            {INTRO_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-[#a6adc8] underline decoration-[#30363d] underline-offset-4 transition-colors hover:text-[#89b4fa] hover:decoration-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main className="mt-16 space-y-16">
        <section id="projects" aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="mb-4 font-mono text-xs tracking-wider text-[#a6adc8]"
          >
            selected projects
          </h2>

          <ul className="divide-y divide-[#21262d] border-t border-b border-[#21262d]">
            {CORE_PROJECTS.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </ul>

          <MoreProjects projects={MORE_PROJECTS} />
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="mb-4 font-mono text-xs tracking-wider text-[#a6adc8]"
          >
            experience
          </h2>

          <ul className="divide-y divide-[#21262d] border-t border-b border-[#21262d]">
            {EXPERIENCES.map((exp) => (
              <li key={exp.role} className="py-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-[15px] font-medium text-[#cdd6f4]">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-[#a6adc8]">
                      · {exp.organization}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#a6adc8]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#a6adc8]">
                  {exp.summary}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="stack" aria-labelledby="stack-heading">
          <h2
            id="stack-heading"
            className="mb-4 font-mono text-xs tracking-wider text-[#a6adc8]"
          >
            stack
          </h2>

          <dl className="divide-y divide-[#21262d] border-t border-b border-[#21262d]">
            {STACK_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono text-xs text-[#a6adc8]">
                  {row.category}
                </dt>
                <dd className="text-sm leading-relaxed text-[#cdd6f4]">
                  {row.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer
        id="connect"
        aria-labelledby="connect-heading"
        className="mt-16 border-t border-[#21262d] pt-10"
      >
        <h2
          id="connect-heading"
          className="mb-3 font-mono text-xs tracking-wider text-[#a6adc8]"
        >
          connect
        </h2>

        <p className="text-sm leading-relaxed text-[#cdd6f4]">
          Always open to discussing backend systems, infrastructure roles, or
          open source.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <CopyEmailButton />

          <ul className="flex items-center gap-4 font-mono text-xs">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a6adc8] underline decoration-[#30363d] underline-offset-4 transition-colors hover:text-[#89b4fa] hover:decoration-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 font-mono text-xs text-[#a6adc8]">
          © 2026 Aditya Paul · Kolkata, India
        </p>
      </footer>

      <NowPlayingBox />
    </div>
  );
}
