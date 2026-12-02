import type { Metadata } from "next";
import type { Language } from "@/data/projects";
import { localizePath } from "@/lib/routes";

interface PageMetadata {
  language: Language;
  /** Portuguese path. */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: { url: string; alt: string };
}

export function createPageMetadata({ language, path, title, description, type = "website", image }: PageMetadata): Metadata {
  const url = localizePath(language, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "pt-BR": path, en: localizePath("en", path), "x-default": path },
    },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: "Enzo Guerreiro",
      locale: language === "pt" ? "pt_BR" : "en_US",
      ...(image ? { images: [image] } : {}),
    },
  };
}
