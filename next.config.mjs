import { readdirSync, readFileSync } from "node:fs";
import { withContentCollections } from "@content-collections/next";

// Published project slugs, baked in at build time so /api/incr can reject
// unknown slugs without bundling every project into the route handler.
const projectSlugs = readdirSync("./content/projects")
	.filter((file) => file.endsWith(".mdx"))
	.filter((file) =>
		/^published:\s*true\b/m.test(
			readFileSync(`./content/projects/${file}`, "utf8").split("---")[1] ?? "",
		),
	)
	.map((file) => file.slice(0, -".mdx".length));

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	// Don't let `next dev` write an AGENTS.md into the public repo (agent notes
	// stay local, see .gitignore). Next 16 docs ship in node_modules/next/dist/docs.
	agentRules: false,
	// Required too: upgrade instructions are a separate managed block that
	// `next dev` writes unless this is off (see next/dist/docs agentRules.md).
	// Trade-off: no upgrade reminders in dev/build output; run `next upgrade` by hand.
	experimental: { agentUpgrade: false },
	env: {
		PROJECT_SLUGS: projectSlugs.join(","),
		// /api/incr only trusts the x-real-ip header that Vercel's proxy sets.
		TRUST_PLATFORM_IP: process.env.VERCEL ? "1" : "",
	},
	// Lets a test build run next to `next dev` without clobbering its cache.
	distDir: process.env.NEXT_DIST_DIR || ".next",
	// The portfolio-site project used the template author's slug until 2026-12-27.
	async redirects() {
		return [
			{ source: "/projects/chronark.com", destination: "/projects/portfolio-site", permanent: true },
		];
	},
	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "X-Frame-Options", value: "DENY" },
					{
						key: "Permissions-Policy",
						value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
					},
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload",
					},
				],
			},
		];
	},
};

export default withContentCollections(nextConfig);
