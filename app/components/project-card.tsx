import type { Project } from "content-collections";
import Image from "next/image";
import { compactNumber, formatDate, projectInitials, thumbFit } from "../lib/projects";

const imageMotion =
  "transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

// "contain" letterboxes on white, matching the screenshot's own background.
const fitClass = {
  cover: "object-cover",
  contain: "bg-white object-contain p-3",
} as const;

/**
 * Thumbnail with a quiet paper-toned initials placeholder underneath. If an
 * image is missing or fails to load (the `alt` is empty, so nothing is
 * drawn), the placeholder simply stays visible.
 */
export function ProjectThumb({
  project,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
  priority = false,
}: {
  project: Project;
  sizes?: string;
  className?: string;
  /** Set on the above-the-fold image so it loads eagerly (LCP). */
  priority?: boolean;
}) {
  const { image } = project;
  const imageClass = `${fitClass[thumbFit(project)]} ${imageMotion}`;
  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-sm bg-alt ring-1 ring-inset ring-line/10 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex select-none items-center justify-center font-serif text-5xl italic text-fg/20"
      >
        {projectInitials(project.title)}
      </span>
      {image?.startsWith("/") ? (
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={imageClass}
        />
      ) : image ? (
        // Remote (GitHub-hosted) screenshots: plain <img>, lazy and async-decoded.
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full ${imageClass}`}
        />
      ) : null}
    </div>
  );
}

/** Date and view count on one line, e.g. "Jun 2024 · 1.2K views". */
export function ProjectMeta({
  project,
  views,
  className = "",
}: {
  project: Project;
  views: number | null;
  className?: string;
}) {
  const date = formatDate(project.date);
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm tabular-nums text-muted ${className}`}>
      {date ? <time dateTime={date.iso}>{date.label}</time> : <span>Undated</span>}
      {views !== null && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {compactNumber(views)} {views === 1 ? "view" : "views"}
          </span>
        </>
      )}
    </p>
  );
}
