import type { MetadataRoute } from "next";
import { photoShoots } from "@/data/photos";
import { projects } from "@/data/projects";
import { localizePath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

const absolute = (path: string) => new URL(path, SITE_URL).href;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projetos",
    ...projects.map((project) => `/projetos/${project.slug}`),
    "/fotos",
    ...photoShoots.map((shoot) => `/fotos/${shoot.slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = { "pt-BR": absolute(path), en: absolute(localizePath("en", path)) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
