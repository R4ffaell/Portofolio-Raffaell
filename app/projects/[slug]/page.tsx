import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mdx } from "../../components/mdx";
import { getProject, getPublishedProjects } from "../../lib/projects";
import { getViewCount } from "../../lib/views";
import { Header } from "./header";
import "./mdx.css";
import { ReportView } from "./view";

export const revalidate = 60;
// Only published slugs exist; anything else is a 404 (drafts never render).
export const dynamicParams = false;

type Params = { slug: string };

type Props = {
  // A Promise since Next 15 (async request APIs).
  params: Promise<Params>;
};

export function generateStaticParams(): Params[] {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const { title, description } = project;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/projects/${project.slug}`,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const views = await getViewCount(project.slug);

  return (
    <>
      <Header project={project} views={views} />
      <ReportView slug={project.slug} />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-12 sm:pb-32 sm:pt-16">
        <article className="prose prose-quoteless max-w-[68ch] sm:prose-lg">
          <Mdx code={project.body.code} />
        </article>
      </div>
    </>
  );
}
