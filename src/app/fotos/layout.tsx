import type { Viewport } from "next";
import "./fotos.css";

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

export default function PhotosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
