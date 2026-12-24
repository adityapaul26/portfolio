import Image from "next/image";
import { BackToTop } from "@/components/BackToTop";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { KolkataClock } from "@/components/KolkataClock";
import { MoreProjects } from "@/components/MoreProjects";
import { NowPlayingBox } from "@/components/NowPlayingBox";
import { ProjectRow } from "@/components/ProjectRow";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  CORE_PROJECTS,
  EXPERIENCES,
  FOOTER_LINKS,
  INTRO_LINKS,
  INTRO_PARAGRAPHS,
  MORE_PROJECTS,
  NAV_LINKS,
  STACK_ROWS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:py-16">
      <header className="space-y-7 border-b border-line pb-12">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src="/thorfinn.png"
                alt="Thorfinn profile picture"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-full border border-line object-cover"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="font-display text-4xl font-normal leading-none tracking-tight sm:text-5xl">
                  <a
                    href="#"
                    className="text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  >
                    Aditya Paul
                  </a>
                </h1>
                <span className="font-mono text-sm text-muted sm:text-base">
                  @adityapaul26
                </span>
              </div>
            </div>

            <ThemeToggle />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <nav aria-label="Primary" className="flex flex-wrap items-center gap-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono text-xs text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <KolkataClock />
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-3.5 text-[15px] leading-relaxed text-muted">
            {INTRO_PARAGRAPHS.map((segments, index) => (
              <p key={index}>
                {segments.map((segment, segIndex) =>
                  segment.highlight ? (
                    <span
                      key={segIndex}
                      className="font-medium text-emphasis"
                    >
                      {segment.text}
                    </span>
                  ) : (
                    <span key={segIndex}>{segment.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>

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
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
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
            className="mb-4 font-mono text-xs tracking-wider text-muted"
          >
            selected projects
          </h2>

          <ul className="divide-y divide-line border-t border-b border-line">
            {CORE_PROJECTS.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </ul>

          <MoreProjects projects={MORE_PROJECTS} />
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="mb-4 font-mono text-xs tracking-wider text-muted"
          >
            experience
          </h2>

          <ul className="divide-y divide-line border-t border-b border-line">
            {EXPERIENCES.map((exp) => (
              <li key={exp.role} className="py-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-[15px] font-medium text-ink">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-muted">
                      · {exp.organization}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="stack" aria-labelledby="stack-heading">
          <h2
            id="stack-heading"
            className="mb-4 font-mono text-xs tracking-wider text-muted"
          >
            stack
          </h2>

          <dl className="divide-y divide-line border-t border-b border-line">
            {STACK_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono text-xs text-muted">
                  {row.category}
                </dt>
                <dd className="text-sm leading-relaxed text-ink">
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
        className="mt-16 border-t border-line pt-10"
      >
        <h2
          id="connect-heading"
          className="mb-3 font-mono text-xs tracking-wider text-muted"
        >
          connect
        </h2>

        <p className="text-sm leading-relaxed text-ink">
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
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 font-mono text-xs text-muted">
          © 2026 Aditya Paul · Kolkata, India
        </p>
      </footer>

      <NowPlayingBox />
      <BackToTop />
    </div>
  );
}
