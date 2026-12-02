import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import RootDocument from "@/components/RootDocument";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f7f8",
};

export const metadata: Metadata = { metadataBase: SITE_URL };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument language="en">{children}</RootDocument>;
}
