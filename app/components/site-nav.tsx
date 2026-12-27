"use client";

import { GithubIcon } from "./github-icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "../lib/site";
import { Monogram } from "./monogram";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-line/10">
      <nav
        aria-label="Main"
        className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-3 px-4 text-[13px] sm:px-6 sm:text-sm"
      >
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="inline-flex min-h-[2.75rem] shrink-0 items-center text-fg"
        >
          <Monogram className="h-7 w-7 md:hidden" />
          <span
            aria-hidden="true"
            className="hidden font-serif text-[1.0625rem] font-medium tracking-[-0.01em] md:inline"
          >
            {site.name}
          </span>
        </Link>
        <ul className="flex min-w-0 items-center gap-3 text-muted sm:gap-6">
          {links.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link whitespace-nowrap transition-colors after:!bg-accent hover:text-fg ${
                    active ? "text-fg" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
          <li className="flex items-center gap-1 border-l border-line/10 pl-2 sm:pl-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] transition-colors hover:bg-fg/[0.06] hover:text-fg"
            >
              <GithubIcon />
            </a>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
