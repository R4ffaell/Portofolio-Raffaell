import type { Project } from "content-collections";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { compactNumber, formatDate, getProjectLinks } from "../../lib/projects";

export function Header({
  project,
  views,
}: {
  project: Project;
  views: number | null;
}) {
  const date = formatDate(project.date);
  const links = getProjectLinks(project);
  const hasMeta = Boolean(date) || views !== null || links.length > 0;

  return (
    <header className="mx-auto max-w-3xl px-6 pt-10 sm:pt-14">
      <nav aria-label="Breadcrumb">
        <Link
          href="/projects"
          className="group inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-sm text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          />
          All projects
        </Link>
      </nav>

      <h1 className="mt-10 text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:mt-14 sm:text-6xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted sm:text-xl">
        {project.description}
      </p>

      {hasMeta && (
        <div className="mt-10 flex flex-col gap-4 border-y border-line/25 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          {(date || views !== null) && (
            <dl className="flex flex-wrap items-center gap-x-2 tabular-nums text-muted [&>div+div]:before:mr-2 [&>div+div]:before:content-['·']">
              {date && (
                <div className="flex">
                  <dt className="sr-only">Date</dt>
                  <dd>
                    <time dateTime={date.iso}>{date.label}</time>
                  </dd>
                </div>
              )}
              {views !== null && (
                <div className="flex">
                  <dt className="sr-only">Page views</dt>
                  <dd>
                    {compactNumber(views)} {views === 1 ? "view" : "views"}
                  </dd>
                </div>
              )}
            </dl>
          )}

          {links.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[2.75rem] items-center gap-1 rounded-sm font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px motion-reduce:transition-none"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </header>
  );
}
