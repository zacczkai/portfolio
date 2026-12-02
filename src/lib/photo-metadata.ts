import type { Metadata } from "next";
import { getShootBySlug, photoShoots } from "@/data/photos";
import type { Language } from "@/data/projects";
import { getCloudinaryPhotoUrl } from "@/lib/cloudinary";
import { createPageMetadata } from "@/lib/page-metadata";

const INDEX_COPY = {
  pt: { title: "Fotografia | Enzo Guerreiro", description: "Portfólio de fotografia de Enzo Guerreiro: moda, marcas, retratos e eventos." },
  en: { title: "Photography | Enzo Guerreiro", description: "Photography portfolio by Enzo Guerreiro: fashion, brands, portraits and events." },
};

export function getPhotosMetadata(language: Language): Metadata {
  const { cover } = photoShoots[0];
  return createPageMetadata({
    language,
    path: "/fotos",
    ...INDEX_COPY[language],
    image: { url: getCloudinaryPhotoUrl(cover.src, 1600), alt: cover.alt[language] },
  });
}

export function getShootMetadata(language: Language, slug: string): Metadata {
  const shoot = getShootBySlug(slug);
  if (!shoot) return {};
  const name = shoot.title[language];
  const count = shoot.photos.length;
  return createPageMetadata({
    language,
    path: `/fotos/${shoot.slug}`,
    title: language === "pt" ? `${name} | Fotografia de Enzo Guerreiro` : `${name} | Photography by Enzo Guerreiro`,
    description: language === "pt" ? `${name}: ${count} fotos de Enzo Guerreiro.` : `${name}: ${count} photos by Enzo Guerreiro.`,
    image: { url: getCloudinaryPhotoUrl(shoot.cover.src, 1600), alt: shoot.cover.alt[language] },
  });
}
