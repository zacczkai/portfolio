import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import RootDocument from "@/components/RootDocument";

export const metadata: Metadata = { title: "404 | Enzo Guerreiro" };

export default function GlobalNotFound() {
  return <RootDocument language="pt"><NotFoundContent /></RootDocument>;
}
