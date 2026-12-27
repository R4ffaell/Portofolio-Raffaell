import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectMeta, ProjectThumb } from "../components/project-card";
import { Reveal } from "../components/reveal";
import { PINNED_SLUG, getPublishedProjects } from "../lib/projects";
import { site } from "../lib/site";
import { getViews } from "../lib/views";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects",
  description:
    "RAG, computer vision, machine learning and data projects by Anakta Raffaell Tambunan.",
};

// Re-render at most once a minute so view counts stay fresh.
export const revalidate = 60;

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectsPage() {
  const projects = getPublishedProjects();
  const views = await getViews(projects.map((p) => p.slug));
  const viewsFor = (slug: string) => (views ? (views[slug] ?? 0) : null);

  const hero =
    projects.find((p) => p.slug === PINNED_SLUG) ??
    projects.find((p) => p.featured) ??
    projects[0];
  // Featured first; the sort is stable, so each group stays newest-first.
  const rest = projects
    .filter((p) => p !== hero)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <div className="mx-auto max-w-5xl px-6 pb-28 pt-20 sm:pt-28">
      <header className="max-w-3xl">
        <h1 className="animate-fade-up text-balance font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          Projects
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-muted"
          style={{ animationDelay: "80ms" }}
        >
          RAG, computer vision, machine learning, and data projects: personal
          builds and a team capstone from Bangkit Academy.
        </p>
      </header>

      {hero && (
        <Reveal className="mt-16 sm:mt-20">
          <article className="border-t border-line/25 pt-8">
            <Link
              href={`/projects/${hero.slug}`}
              className="group grid gap-8 rounded-sm lg:grid-cols-12 lg:gap-12"
            >
              <ProjectThumb
                project={hero}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] lg:col-span-7"
              />
              <div className="flex flex-col lg:col-span-5 lg:py-2">
                <ProjectMeta project={hero} views={viewsFor(hero.slug)} />
                <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.1] tracking-tight decoration-1 underline-offset-[6px] group-hover:underline sm:text-5xl">
                  {hero.title}
                </h2>
                <p className="mt-5 line-clamp-5 text-pretty text-lg leading-relaxed text-muted">
                  {hero.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-1.5 font-medium text-accent lg:mt-auto lg:pt-8">
                  Read the write-up
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </Link>
          </article>
        </Reveal>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="more-projects" className="mt-20 sm:mt-28">
          <div className="flex items-baseline justify-between gap-6 border-b border-line/25 pb-4">
            <h2 id="more-projects" className="font-serif text-2xl tracking-tight sm:text-3xl">
              More projects
            </h2>
            <p className="text-sm tabular-nums text-muted">
              {projects.length} published
            </p>
          </div>
          <ol>
            {rest.map((project, i) => (
              <li key={project.slug} className="border-b">
                <Reveal delay={i * 60}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-8 sm:grid-cols-[3.5rem_1fr_11rem] sm:gap-x-8 sm:py-10"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1 font-serif text-lg tabular-nums text-muted"
                    >
                      {pad(i + 1)}
                    </span>
                    <div className="min-w-0">
                      <ProjectMeta project={project} views={viewsFor(project.slug)} />
                      <h3 className="mt-2 text-balance font-serif text-2xl leading-snug tracking-tight decoration-1 underline-offset-4 group-hover:underline sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-[60ch] leading-relaxed text-muted">
                        {project.description}
                      </p>
                    </div>
                    <ProjectThumb
                      project={project}
                      sizes="176px"
                      className="hidden aspect-[4/3] self-start sm:block"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      )}

      <Reveal className="mt-24 sm:mt-32">
        <section
          aria-labelledby="projects-cta"
          className="flex flex-col items-start justify-between gap-6 border-t border-line/25 pt-10 sm:flex-row sm:items-end"
        >
          <div>
            <h2 id="projects-cta" className="font-serif text-3xl tracking-tight sm:text-4xl">
              Hiring for AI or ML?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-muted">
              I’m open to {site.openTo}. My resume has the full details.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Contact me
            </Link>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
