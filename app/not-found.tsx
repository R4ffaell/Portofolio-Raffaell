import { ArrowRight } from "lucide-react";
import Link from "next/link";

const suggestions = [
  { name: "Experience", href: "/experience", detail: "Work history, education, and skills" },
  { name: "Projects", href: "/projects", detail: "Computer vision, ML, and data work" },
  { name: "Contact", href: "/contact", detail: "Email, LinkedIn, and GitHub" },
];

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center px-6 py-24">
      <h1 className="font-serif text-5xl font-medium tracking-[-0.02em] [text-wrap:balance] sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
        This address doesn’t lead anywhere, or the page has moved. Start from the home
        page, or pick one of the sections below.
      </p>
      <div className="mt-8">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>

      <nav aria-label="Suggested pages" className="mt-16">
        <ul className="border-t border-line/10">
          {suggestions.map((s) => (
            <li key={s.href} className="border-b border-line/10">
              <Link
                href={s.href}
                className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-accent"
              >
                <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-serif text-xl font-medium sm:w-32">{s.name}</span>
                  <span className="text-sm text-muted">{s.detail}</span>
                </span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 self-center text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
