import type { MetadataRoute } from "next";
import { site } from "./lib/site";

// Colors mirror the brand palette: paper #F6F3EE and forest #1E4D3B.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.initials,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F3EE",
    theme_color: "#1E4D3B",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
