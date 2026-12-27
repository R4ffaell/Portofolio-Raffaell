import type { MetadataRoute } from "next";
import { getPublishedProjects } from "./lib/projects";
import { site } from "./lib/site";

const staticRoutes = ["", "/projects", "/experience", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const projects: MetadataRoute.Sitemap = getPublishedProjects().map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...projects];
}
