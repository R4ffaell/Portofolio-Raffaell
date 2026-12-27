import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import { CopyButton } from "../components/copy-button";
import { site } from "../lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Get in touch with Anakta Raffaell Tambunan.",
};

/** "https://github.com/R4ffaell" -> "github.com/R4ffaell" */
const displayUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const channels = [
  {
    label: "LinkedIn",
    description: "Professional background and network",
    handle: displayUrl(site.linkedin),
    href: site.linkedin,
  },
  {
    label: "GitHub",
    description: "Source code for projects and experiments",
    handle: displayUrl(site.github),
    href: site.github,
  },
  {
    label: "Resume",
    description: "Experience, education and skills in one document",
    handle: "Google Drive",
    href: site.resume,
  },
] as const;

/** Shared two-column rhythm: label on the left, content on the right. */
const grid = "grid gap-x-10 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)]";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-28 pt-20 sm:pt-28">
      <header className="animate-fade-up max-w-3xl">
        <h1 className="text-balance font-serif text-4xl leading-tight tracking-tight sm:text-6xl sm:leading-[1.08]">
          Open to conversations about LLMs, RAG, and data engineering
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          I’m open to {site.openTo}. Email is the most direct way to reach me. Based in{" "}
          {site.location}.
        </p>
      </header>

      <section
        aria-labelledby="email-heading"
        className={`${grid} mt-16 border-t border-line/10 pt-8 sm:mt-20`}
      >
        <h2 id="email-heading" className="font-sans text-sm font-normal leading-6 text-muted">
          Email
        </h2>
        <div className="min-w-0">
          <a
            href={`mailto:${site.email}`}
            className="break-words font-serif text-xl tracking-tight [overflow-wrap:anywhere] underline decoration-line/20 underline-offset-[0.2em] transition-colors hover:decoration-accent min-[400px]:text-2xl sm:text-4xl"
          >
            {site.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              <Mail size={16} aria-hidden="true" />
              Send an email
            </a>
            <CopyButton text={site.email} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="elsewhere-heading"
        className={`${grid} mt-16 border-t border-line/10 pt-8 sm:mt-20`}
      >
        <h2 id="elsewhere-heading" className="font-sans text-sm font-normal leading-6 text-muted">
          Elsewhere
        </h2>
        <ul className="border-b border-line/10">
          {channels.map((c, i) => (
            <li key={c.label} className={i === 0 ? "" : "border-t border-line/10"}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 pb-6 ${i === 0 ? "pt-0" : "pt-6"}`}
              >
                <span className="min-w-0">
                  <span className="block font-serif text-2xl tracking-tight transition-colors group-hover:text-accent">
                    {c.label}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{c.description}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-fg">
                  <span className="hidden break-all sm:inline">{c.handle}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
