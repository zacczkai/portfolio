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

const INDEX_COPY = {
  pt: { title: "Projetos | Enzo Guerreiro", description: "Todos os projetos de Enzo Guerreiro: vídeo, motion, identidade visual, posts e impressos." },
  en: { title: "Projects | Enzo Guerreiro", description: "All projects by Enzo Guerreiro: video, motion, visual identity, posts and print." },
};

export function getProjectsMetadata(language: Language): Metadata {
  return createPageMetadata({ language, path: "/projetos", ...INDEX_COPY[language] });
}
