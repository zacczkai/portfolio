import type { NextConfig } from "next";

/** Old project addresses, kept so shared links still open the right case. */
const RENAMED_PROJECTS: Record<string, string> = {
  "traducao-visual-temas-complexos": "carrossel-conselho-deliberativo",
  "educacao-financeira-leitura-fluida": "carrossel-educacao-financeira",
  "inbound-marketing-agora-futuro": "carrossel-reserva-de-emergencia",
  "halloween-verdadeiro-medo": "post-halloween",
  "dia-das-criancas-educacao-conscientizacao": "post-dia-das-criancas",
  "spider-verse-frenesi-dualidade": "spider-verse",
  "la-la-land-estetica-melancolia": "la-la-land",
  "fight-club-peso-projecao": "fight-club",
};

const nextConfig: NextConfig = {
  devIndicators: false,
  redirects() {
    return Object.entries(RENAMED_PROJECTS).flatMap(([from, to]) => [
      { source: `/projetos/${from}`, destination: `/projetos/${to}`, permanent: true },
      { source: `/en/projects/${from}`, destination: `/en/projects/${to}`, permanent: true },
    ]);
  },
  experimental: { globalNotFound: true },
  images: {
    qualities: [75, 95],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/amh1rowo/**" },
      { protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" },
    ],
  },
};

export default nextConfig;
