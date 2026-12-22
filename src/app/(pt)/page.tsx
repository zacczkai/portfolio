import HomePage from "@/components/HomePage";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  language: "pt",
  path: "/",
  title: "Enzo Guerreiro | Motion, edição e design",
  description: "Portfólio de Enzo Guerreiro, de Brasília: vídeo, motion, design institucional e fotografia.",
});

export default function Page() {
  return <HomePage language="pt" />;
}
