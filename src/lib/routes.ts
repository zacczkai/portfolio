import type { Language } from "../data/projects";

const ENGLISH_SEGMENTS: Record<string, string> = { fotos: "photos", projetos: "projects" };
const PORTUGUESE_SEGMENTS = Object.fromEntries(Object.entries(ENGLISH_SEGMENTS).map(([pt, en]) => [en, pt]));

export function getPathLanguage(path: string): Language {
  return /^\/en(?=$|[/?#])/.test(path) ? "en" : "pt";
}

function swapSection(path: string, segments: Record<string, string>) {
  return path.replace(/^\/([^/?#]+)/, (match, segment: string) => (segments[segment] ? `/${segments[segment]}` : match));
}

/** Portuguese path, the one used in the code, to the address in the given language. */
export function localizePath(language: Language, path: string) {
  if (language === "pt") return path;
  const translated = swapSection(path, ENGLISH_SEGMENTS);
  const isHome = /^\/(?=$|[?#])/.test(translated);
  return `/en${isHome ? translated.slice(1) : translated}`;
}

/** Any address back to the Portuguese path. */
export function stripLanguage(path: string) {
  if (getPathLanguage(path) === "pt") return path;
  const rest = path.slice("/en".length);
  return swapSection(rest.startsWith("/") ? rest : `/${rest}`, PORTUGUESE_SEGMENTS);
}

/** Same page in the other language. */
export function switchLanguagePath(path: string, language: Language) {
  return localizePath(language, stripLanguage(path));
}
