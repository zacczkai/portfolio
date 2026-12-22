import type { Language } from "@/data/projects";
import { BEHANCE, LINKEDIN, TIKTOK } from "@/lib/contact";
import { localizePath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

const COPY = {
  pt: { jobTitle: "Estagiário de Comunicação", knowsAbout: ["Edição de vídeo", "Motion design", "Design gráfico", "Identidade visual", "Fotografia"] },
  en: { jobTitle: "Communications Intern", knowsAbout: ["Video editing", "Motion design", "Graphic design", "Visual identity", "Photography"] },
};

/** Structured data for search engines. Contact details stay out, so scrapers do not get them in a ready format. */
export function getPersonSchema(language: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Enzo Guerreiro",
    url: new URL(localizePath(language, "/"), SITE_URL).href,
    image: new URL("/images/retrato-enzo.jpg", SITE_URL).href,
    ...COPY[language],
    worksFor: { "@type": "Organization", name: "DF-Previcom" },
    affiliation: { "@type": "CollegeOrUniversity", name: "IDP" },
    address: { "@type": "PostalAddress", addressLocality: "Brasília", addressRegion: "DF", addressCountry: "BR" },
    sameAs: [LINKEDIN, BEHANCE, TIKTOK],
  };
}
