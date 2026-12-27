import Link from "next/link";
import { site } from "../lib/site";

const pages = [
  { name: "Home", href: "/" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const contacts: { name: string; href: string; external: boolean }[] = [
  { name: "Email", href: `mailto:${site.email}`, external: false },
  { name: "LinkedIn", href: site.linkedin, external: true },
  { name: "GitHub", href: site.github, external: true },
].filter((c) => Boolean(c.href) && c.href !== "mailto:");

const linkClass =
  "inline-flex min-h-[2.75rem] items-center text-fg/80 underline-offset-4 transition-colors hover:text-fg hover:underline hover:decoration-accent sm:min-h-0";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/10 text-sm">
      <div className="mx-auto max-w-5xl px-6 pb-10 pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-16">
          <div className="col-span-2 max-w-sm sm:col-span-1">
            <Link href="/" className="font-serif text-xl font-medium tracking-[-0.01em] text-fg">
              {site.name}
            </Link>
            <p className="mt-3 leading-6 text-muted">{site.description}</p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages" className="font-serif text-base italic text-muted">
              Pages
            </h2>
            <ul className="mt-3 sm:space-y-2">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-base italic text-muted">Contact</h2>
            <ul className="mt-3 sm:space-y-2">
              {contacts.map(({ name, href, external }) => (
                <li key={name}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={linkClass}
                  >
                    {name}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-line/10 pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
