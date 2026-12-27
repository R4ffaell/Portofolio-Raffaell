import Image from "next/image";
import Link from "next/link";
import { useMDXComponent } from "@content-collections/mdx/react";
import {
  type ComponentPropsWithoutRef,
  createElement,
} from "react";

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ");

type Level = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

function heading(tag: Level, base: string) {
  return function Heading({ className, ...props }: ComponentPropsWithoutRef<"h1">) {
    return createElement(tag, { ...props, className: cx(base, className) });
  };
}

const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");

// Body copy, lists, tables and spacing come from `prose` (tokens in global.css).
// These overrides only set the editorial voice: serif headings, quiet links,
// hairline media and code that sits in the warm palette.
const serifHeading = "scroll-m-20 text-balance font-serif font-medium tracking-tight";

const components = {
  // The project header already renders the page's <h1>, so a "# Heading" in
  // the MDX becomes an <h2> to keep one h1 per page.
  h1: heading("h2", cx(serifHeading, "mt-14 text-[1.875em] leading-tight first:mt-0")),
  h2: heading("h2", cx(serifHeading, "mt-14 text-[1.625em] leading-tight first:mt-0")),
  h3: heading("h3", cx(serifHeading, "mt-10 text-[1.3em] leading-snug")),
  h4: heading("h4", "mt-8 scroll-m-20 font-semibold"),
  h5: heading("h5", "mt-8 scroll-m-20 font-semibold"),
  h6: heading("h6", "mt-8 scroll-m-20 font-semibold text-muted"),
  a: ({ href = "", className, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const classes = cx(
      "font-medium text-accent underline decoration-accent/40 decoration-1 underline-offset-4 transition-colors hover:decoration-accent",
      className,
    );
    if (isExternal(href)) {
      return (
        <a {...props} href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a {...props} href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  },
  blockquote: ({ className, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className={cx(
        "border-l border-line/30 pl-6 font-serif text-[1.15em] font-normal not-italic leading-relaxed text-fg",
        className,
      )}
      {...props}
    />
  ),
  // Plain <img> on purpose: README screenshots are remote and arbitrary-sized.
  // A Markdown title (![alt](src "Caption")) becomes a visible caption; spans
  // keep the markup valid inside the <p> Markdown wraps images in.
  img: ({ className, alt = "", title, ...props }: ComponentPropsWithoutRef<"img">) => {
    const img = (
      <img
        {...props}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cx("rounded-sm", title && "my-0", className)}
      />
    );
    if (!title) return img;
    return (
      <span className="my-10 block">
        {img}
        <span className="mt-3 block text-sm leading-snug text-muted">{title}</span>
      </span>
    );
  },
  figure: ({ className, ...props }: ComponentPropsWithoutRef<"figure">) => (
    <figure className={cx("my-10", className)} {...props} />
  ),
  figcaption: ({ className, ...props }: ComponentPropsWithoutRef<"figcaption">) => (
    <figcaption className={cx("mt-3 text-sm leading-snug text-muted", className)} {...props} />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => <hr className="my-14" {...props} />,
  table: ({ className, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-8 w-full overflow-x-auto">
      <table className={cx("my-0 w-full tabular-nums", className)} {...props} />
    </div>
  ),
  th: ({ className, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th
      className={cx(
        "text-left font-semibold [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className={cx(
        "text-left [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className={cx(
        "my-8 overflow-x-auto rounded-md bg-[#1b1a18] px-5 py-4 text-[0.8125rem] leading-relaxed ring-1 ring-inset ring-white/5 sm:text-sm",
        className,
      )}
      {...props}
    />
  ),
  // Inline code; code inside <pre> is reset in mdx.css.
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={cx(
        "rounded-sm bg-fg/[0.07] px-1.5 py-0.5 font-mono text-[0.875em] font-normal text-fg",
        className,
      )}
      {...props}
    />
  ),
  Image,
};

export function Mdx({ code }: { code: string }) {
  const Component = useMDXComponent(code);

  return (
    <div className="mdx">
      <Component components={components} />
    </div>
  );
}
