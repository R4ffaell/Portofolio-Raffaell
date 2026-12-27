import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  certifications,
  education,
  jobs,
  languages,
  organization,
  skills,
  summary,
} from "../lib/profile";
import { site } from "../lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/experience" },
  title: "Experience",
  description:
    "Work experience, education, certifications and skills of Anakta Raffaell Tambunan.",
};

const sections = [
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills" },
] as const;

type SectionId = (typeof sections)[number]["id"];

/** Left column holds numbers and dates; right column holds titles and content. */
const grid = "grid gap-x-10 gap-y-2 sm:grid-cols-[10rem_minmax(0,1fr)]";

const number = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

function Section({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24 border-t border-line/10 pt-8">
      <div className={`${grid} items-baseline`}>
        <span aria-hidden="true" className="text-sm tabular-nums text-muted">
          {number(id)}
        </span>
        <h2 id={id} className="font-serif text-3xl tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}

/** One CV entry: dates (and place) on the left, the substance on the right. */
function Entry({
  period,
  place,
  current,
  children,
}: {
  period?: string;
  place?: string;
  current?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`${grid} border-t border-line/10 py-8 first:border-t-0 first:pt-0`}>
      <div className="text-sm leading-6 text-muted">
        {period && <p className="tabular-nums text-fg">{period}</p>}
        {place && <p>{place}</p>}
        {current && <p className="text-accent">Current role</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-[0.9375rem] leading-7 text-muted marker:text-line/40">
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-28 pt-20 sm:pt-28">
      <header className="animate-fade-up">
        <h1 className="font-serif text-5xl tracking-tight sm:text-7xl">Experience</h1>
        <p className="mt-4 text-sm text-muted">
          {site.name} · {site.location}
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          {summary}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View resume
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            LinkedIn
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="On this page" className="mt-16">
          <ol className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group inline-flex items-baseline gap-2 text-muted transition-colors hover:text-fg"
                >
                  <span aria-hidden="true" className="tabular-nums">
                    {number(s.id)}
                  </span>
                  <span className="underline decoration-line/20 underline-offset-4 transition-colors group-hover:decoration-accent">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-24">
        <Section id="work" title="Work">
          <ol>
            {jobs.map((job) => (
              <li key={job.org + job.period}>
                <Entry period={job.period} place={job.place} current={job.current}>
                  <h3 className="font-serif text-2xl leading-snug tracking-tight">{job.role}</h3>
                  <p className="mt-1 text-[0.9375rem] font-medium">{job.org}</p>
                  <Bullets items={job.points} />
                </Entry>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <Entry period={education.period} place={education.place}>
            <h3 className="font-serif text-2xl leading-snug tracking-tight">{education.degree}</h3>
            <p className="mt-1 text-[0.9375rem] font-medium">{education.school}</p>
            <p className="mt-4 text-[0.9375rem] text-muted">
              GPA <span className="tabular-nums text-fg">{education.gpa}</span>
            </p>
            <p className="mt-2 text-[0.9375rem] leading-6 text-muted">
              Thesis:{" "}
              <Link
                href="/projects/Driver-Monitoring"
                className="text-fg underline decoration-line/20 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {education.thesis}
              </Link>
            </p>
          </Entry>
        </Section>

        <Section id="leadership" title="Leadership">
          <Entry period={organization.period}>
            <h3 className="font-serif text-2xl leading-snug tracking-tight">{organization.role}</h3>
            <p className="mt-1 text-[0.9375rem] font-medium">{organization.name}</p>
            <Bullets items={organization.points} />
          </Entry>
        </Section>

        <Section id="certifications" title="Certifications">
          <div className={grid}>
            <span aria-hidden="true" className="hidden sm:block" />
            <ul>
              {certifications.map((cert) => (
                <li
                  key={cert}
                  className="border-t border-line/10 py-4 text-[0.9375rem] leading-6 first:border-t-0 first:pt-0"
                >
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl>
            {Object.entries(skills).map(([group, items]) => (
              <div
                key={group}
                className={`${grid} border-t border-line/10 py-5 first:border-t-0 first:pt-0`}
              >
                <dt className="text-sm font-medium leading-6">{group}</dt>
                <dd className="text-[0.9375rem] leading-7 text-muted">{items.join(", ")}</dd>
              </div>
            ))}
            <div className={`${grid} border-t border-line/10 py-5`}>
              <dt className="text-sm font-medium leading-6">Languages</dt>
              <dd className="text-[0.9375rem] leading-7 text-muted">{languages}</dd>
            </div>
          </dl>
        </Section>
      </div>
    </div>
  );
}
