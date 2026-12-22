import HomePage from "@/components/HomePage";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  language: "en",
  path: "/",
  title: "Enzo Guerreiro | Motion, editing and design",
  description: "Portfolio of Enzo Guerreiro, from Brasília, Brazil: video, motion, institutional design and photography.",
});

export default function Page() {
  return <HomePage language="en" />;
}
