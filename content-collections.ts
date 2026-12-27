import { defineCollection, defineConfig } from "@content-collections/core";
import { type Options, compileMDX } from "@content-collections/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { z } from "zod";

type Plugin = Extract<NonNullable<Options["rehypePlugins"]>[number], (...args: never[]) => unknown>;

type HastElement = {
	children: unknown[];
	properties: { className: string[] };
};

// Same Markdown pipeline the site used with Contentlayer: GFM tables/lists,
// heading ids + anchor links, and github-dark code highlighting.
const remarkPlugins: Options["remarkPlugins"] = [remarkGfm];
const rehypePlugins: Options["rehypePlugins"] = [
	rehypeSlug,
	[
		// 0.10.x is pinned on purpose: newer majors change the markup that
		// app/projects/[slug]/mdx.css styles. Its types target unified 10, hence the cast.
		rehypePrettyCode as unknown as Plugin,
		{
			theme: "github-dark",
			onVisitLine(node: HastElement) {
				// Prevent lines from collapsing in `display: grid` mode, and allow empty
				// lines to be copy/pasted
				if (node.children.length === 0) {
					node.children = [{ type: "text", value: " " }];
				}
			},
			onVisitHighlightedLine(node: HastElement) {
				node.properties.className.push("line--highlighted");
			},
			onVisitHighlightedWord(node: HastElement) {
				node.properties.className = ["word--highlighted"];
			},
		},
	],
	[
		rehypeAutolinkHeadings,
		{
			properties: {
				className: ["subheading-anchor"],
				ariaLabel: "Link to section",
			},
		},
	],
];

const projects = defineCollection({
	name: "projects",
	typeName: "Project",
	directory: "content/projects",
	include: "**/*.mdx",
	schema: z.object({
		published: z.boolean().optional(),
		featured: z.boolean().default(false),
		title: z.string(),
		description: z.string(),
		// Quoted dates arrive as strings, unquoted ones as YAML timestamps.
		date: z.union([z.string(), z.date()]).optional(),
		url: z.string().optional(),
		repository: z.string().optional(),
		// Thumbnail: a "/images/..." path in /public, or an absolute image URL.
		image: z.string().optional(),
		content: z.string(),
	}),
	transform: async ({ content, _meta, ...fields }, context) => {
		const code = await compileMDX(context, { content, _meta }, {
			remarkPlugins,
			rehypePlugins,
		});
		// e.g. "PDF-AI" for content/projects/PDF-AI.mdx
		const slug = _meta.path;
		return {
			...fields,
			// Normalised to an ISO timestamp, as Contentlayer's `date` field did.
			date: fields.date ? new Date(fields.date).toISOString() : undefined,
			slug,
			path: `/projects/${slug}`,
			body: { raw: content, code },
		};
	},
});

export default defineConfig({
	content: [projects],
});
