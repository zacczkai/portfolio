import type { Metadata } from "next";
import type { Language } from "@/data/projects";
import { localizePath } from "@/lib/routes";

/** Shown when a link is shared on WhatsApp, LinkedIn and others. */
const SHARE_IMAGE = {
  pt: { url: "/images/compartilhar-pt.jpg", width: 1200, height: 630, alt: "Enzo Guerreiro: vídeo, motion e design" },
  en: { url: "/images/compartilhar-en.jpg", width: 1200, height: 630, alt: "Enzo Guerreiro: video, motion and design" },
};

interface PageMetadata {
  language: Language;
  /** Portuguese path. */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  /** Default: the picture with the name and portrait. */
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
      images: [image ?? SHARE_IMAGE[language]],
    },
  };
}
