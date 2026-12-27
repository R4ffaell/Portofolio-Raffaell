import "../global.css";
import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "./components/analytics";
import { SiteFooter } from "./components/site-footer";
import { SiteNav } from "./components/site-nav";
import { education, jobs, technologies } from "./lib/profile";
import { site } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // No root canonical on purpose: each page sets its own `alternates.canonical`.
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en-US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3EE" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

const currentJob = jobs.find((j) => j.current);

// Built only from facts in lib/site.ts and lib/profile.ts.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "Indonesia",
  },
  ...(currentJob && {
    jobTitle: currentJob.role,
    worksFor: { "@type": "Organization", name: currentJob.org },
  }),
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: technologies,
  sameAs: [site.github, site.linkedin],
};
// Escape "<" so the JSON can never close the script tag early.
const personJsonLdHtml = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
  // Next has no fallback metrics for Newsreader; skip the size-adjusted fallback.
  adjustFontFallback: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Runs before first paint so there is no light/dark flash. Saved choice wins,
// otherwise the OS preference (dark if it can't be read). The "js" class lets
// CSS hide scroll-reveal content only when JavaScript is available.
const themeScript = `(function(){var h=document.documentElement;h.classList.add("js");try{var s=localStorage.getItem("theme");var d=s?s==="dark":!window.matchMedia("(prefers-color-scheme: light)").matches;h.classList.toggle("dark",d)}catch(e){h.classList.add("dark")}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* rome-ignore lint/security/noDangerouslySetInnerHtml: constant theme-init script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Analytics />
        <script
          type="application/ld+json"
          // rome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD from site constants, "<" escaped
          dangerouslySetInnerHTML={{ __html: personJsonLdHtml }}
        />
      </head>
      <body
        className={`flex min-h-screen flex-col bg-canvas font-sans text-fg antialiased ${
          process.env.NODE_ENV === "development" ? "debug-screens" : ""
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="flex-1 pt-12">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
