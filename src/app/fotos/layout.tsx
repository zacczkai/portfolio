import type { Viewport } from "next";
import "./fotos.css";

export const viewport: Viewport = {
  themeColor: "#f0f1f1",
};

export default function PhotosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
