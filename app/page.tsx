import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectThumb } from "./components/project-card";
import { ScrollText } from "./components/scroll-text";
import { education, highlights, jobs, skills } from "./lib/profile";
import { formatDate, getFeaturedProjects } from "./lib/projects";
import { site } from "./lib/site";

const ABOUT =
  "Computer Engineering graduate. Now delivering AI and data work for enterprise clients, from requirements gathering to stakeholder presentations.";

/** Capability areas shown on the home page, taken verbatim from the CV skill groups. */
const CAPABILITY_AREAS = [
  "AI, LLM & NLP",
  "Databases & Data Engineering",
  "Cloud, MLOps & Observability",
  "Computer Vision",
] as const;

const capabilities = CAPABILITY_AREAS.filter((area) => skills[area]).map((area) => ({
  area,
  items: skills[area].slice(0, 6),
}));

const currentJob = jobs.find((job) => job.current);

// The surname is set in italic: the one emphasised word in the masthead.
const nameParts = site.name.split(" ");
const surname = nameParts.pop();
const givenNames = nameParts.join(" ");

const pad = (n: number) => String(n).padStart(2, "0");

const textLink =
  "font-medium text-accent underline decoration-accent/30 decoration-1 underline-offset-4 transition-colors hover:decoration-accent";

/** A titled block: serif heading in a narrow left column, content on the right. */
function Section({
  id,
  title,
  children,
  footer,
}: {
  id: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <div className="grid gap-10 border-t pt-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id={id} className="font-serif text-3xl leading-tight sm:text-4xl">
            {title}
          </h2>
          {footer ? <div className="mt-4 text-sm">{footer}</div> : null}
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const featured = getFeaturedProjects(4);

  return (
    <>
      {/* Masthead */}
      <section className="hero-h mx-auto flex max-w-5xl flex-col justify-end px-6 pb-16 pt-20 sm:pb-24">
        <h1
          className="animate-fade-up font-serif text-[clamp(3.25rem,11vw,6rem)] leading-[0.95] tracking-[-0.03em]"
          style={{ animationDelay: "0ms" }}
        >
          {givenNames} <em className="italic">{surname}</em>
        </h1>

        <div
          className="animate-fade-up mt-12 grid gap-10 border-t pt-8 md:grid-cols-12 md:gap-8"
          style={{ animationDelay: "140ms" }}
        >
          <div className="md:col-span-7">
            <p className="max-w-[30ch] font-serif text-2xl leading-snug sm:text-3xl">
              Building LLM workflows and cloud data pipelines at work, and a
              retrieval-augmented generation (RAG) app on my own.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn btn-primary">
                View projects
                <ArrowRight size={16} aria-hidden="true" />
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
          </div>

          <dl className="grid content-start gap-5 text-sm md:col-span-4 md:col-start-9">
            <div>
              <dt className="text-muted">Open to</dt>
              <dd className="mt-1">{site.openTo}</dd>
            </div>
            {currentJob ? (
              <div>
                <dt className="text-muted">Currently</dt>
                <dd className="mt-1">
                  {currentJob.shortRole}, {currentJob.shortOrg}
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="text-muted">Based in</dt>
              <dd className="mt-1">{site.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Education</dt>
              <dd className="mt-1">
                {education.degree}, {education.school}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Statement + highlights */}
      <section aria-label="About" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        <div className="border-t pt-12 sm:pt-16">
          <p className="max-w-4xl font-serif text-3xl leading-[1.2] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
            <ScrollText text={ABOUT} />
          </p>

          <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t pt-8 sm:mt-24 md:grid-cols-4">
            {highlights.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col pr-6 ${i % 2 ? "border-l pl-6" : ""} ${
                  i > 0 ? "md:border-l md:pl-6" : ""
                }`}
              >
                <dt className="order-2 mt-3 text-sm font-medium">{item.label}</dt>
                <dd className="order-1 font-serif text-4xl leading-none tabular-nums sm:text-5xl">
                  {item.value}
                </dd>
                <dd className="order-3 mt-1 text-sm text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Capabilities */}
      <Section id="capabilities-title" title="Capabilities">
        <ul className="divide-y border-b">
          {capabilities.map((cap) => (
            <li
              key={cap.area}
              className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <h3 className="font-serif text-xl leading-snug">{cap.area}</h3>
              <p className="leading-relaxed text-muted">{cap.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Experience */}
      <Section
        id="experience-title"
        title="Experience"
        footer={
          <Link href="/experience" className={textLink}>
            Full experience, education and skills
          </Link>
        }
      >
        <ol className="divide-y border-b">
          {jobs.map((job, i) => (
            <li
              key={job.org + job.period}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 py-6 first:pt-0 sm:grid-cols-[2.5rem_11rem_1fr] sm:gap-x-6"
            >
              <span aria-hidden="true" className="pt-1 text-sm tabular-nums text-muted">
                {pad(i + 1)}
              </span>
              <span
                className={`col-start-2 pt-1 text-sm tabular-nums sm:col-start-auto ${
                  job.current ? "font-medium text-accent" : "text-muted"
                }`}
              >
                {job.period}
              </span>
              <div className="col-start-2 sm:col-start-auto">
                <h3 className="font-serif text-xl leading-snug">
                  {job.shortRole}
                  <span className="text-muted">, {job.shortOrg}</span>
                </h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Selected work */}
      {featured.length > 0 ? (
        <Section
          id="work-title"
          title="Selected work"
          footer={
            <Link href="/projects" className={textLink}>
              All projects
            </Link>
          }
        >
          <ol className="divide-y border-b">
            {featured.map((project, i) => {
              const date = formatDate(project.date);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-8 sm:grid-cols-[2.5rem_1fr_12rem] sm:gap-x-6"
                  >
                    <span aria-hidden="true" className="pt-2 text-sm tabular-nums text-muted">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl leading-snug transition-colors group-hover:text-accent sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-[60ch] leading-relaxed text-muted">
                        {project.description}
                      </p>
                      <p className="mt-4 flex max-w-[60ch] items-center gap-2 text-sm">
                        {date ? (
                          <time dateTime={date.iso} className="tabular-nums text-muted">
                            {date.label}
                          </time>
                        ) : null}
                        <span className="ml-auto inline-flex items-center gap-1 font-medium text-accent">
                          View project
                          <ArrowRight
                            size={14}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                          />
                        </span>
                      </p>
                    </div>
                    <ProjectThumb
                      project={project}
                      sizes="192px"
                      className="hidden self-start rounded-sm border sm:block"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </Section>
      ) : null}

      {/* Contact */}
      <section aria-labelledby="contact-title" className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pb-32 sm:pt-20">
        <div className="border-t pt-12 sm:pt-16">
          <h2
            id="contact-title"
            className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.02] tracking-[-0.02em]"
          >
            Get in touch
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            For conversations about LLM and RAG work, data engineering, and machine learning.
          </p>
          <p className="mt-8 font-serif text-xl sm:text-3xl">
            <a href={`mailto:${site.email}`} className="underline decoration-line/30 decoration-1 underline-offset-[6px] transition-colors [overflow-wrap:anywhere] hover:text-accent hover:decoration-accent">
              {site.email}
            </a>
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Contact
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
