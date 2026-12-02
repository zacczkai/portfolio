import type { Viewport } from "next";
import type { ReactNode } from "react";
import "@/app/fotos.css";

export const viewport: Viewport = {
  themeColor: "#f0f1f1",
};

export default function PhotosLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
