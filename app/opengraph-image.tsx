import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#F6F3EE";
const ink = "#1A1A1A";
const forest = "#1E4D3B";

export default async function OpengraphImage() {
  // Static Newsreader (OFL) read from the repo: the image renderer has no system fonts.
  const newsreader = await readFile(join(process.cwd(), "app/fonts/Newsreader-Medium.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "72px 88px",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              background: forest,
              color: paper,
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: -1,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: forest }}>
            {site.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              width: 120,
              height: 4,
              background: forest,
              margin: "36px 0 28px",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 32,
              lineHeight: 1.35,
              color: "#4A4742",
              maxWidth: 940,
            }}
          >
            {site.description}
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 32, fontSize: 22, color: "#4A4742" }}>
          {site.location}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Newsreader", data: newsreader, weight: 500, style: "normal" }],
    },
  );
}
