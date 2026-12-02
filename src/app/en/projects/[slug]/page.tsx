import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";
import { getProjectMetadata } from "@/lib/project-metadata";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  return getProjectMetadata("en", slug);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const adjacent = getAdjacentProjects(slug);
  if (!project || !adjacent) notFound();

  return <CaseStudy project={project} previous={adjacent.previous} next={adjacent.next} />;
}
