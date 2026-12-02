import type { Metadata } from "next";
import { getProjectBySlug, type Language } from "@/data/projects";
import { createPageMetadata } from "@/lib/page-metadata";
import { getProjectCover } from "@/lib/project-cover";

export function getProjectMetadata(language: Language, slug: string): Metadata {
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const copy = project.copy[language];
  return createPageMetadata({
    language,
    path: `/projetos/${project.slug}`,
    title: `${copy.shortTitle} | Enzo Guerreiro`,
    description: copy.summary,
    type: "article",
    image: { url: getProjectCover(project, 1600), alt: copy.title },
  });
}
