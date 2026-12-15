import { Analytics } from "@vercel/analytics/next";
import { Anek_Latin, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import LanguagePrompt from "@/components/LanguagePrompt";
import { ShutterProvider } from "@/components/photos/Shutter";
import { LanguageProvider } from "@/context/LanguageContext";
import type { Language } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import "@/app/globals.css";

const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootDocument({ language, children }: Readonly<{ language: Language; children: ReactNode }>) {
  preconnect("https://res.cloudinary.com", { crossOrigin: "anonymous" });

  return (
    <html lang={language} data-scroll-behavior="smooth" className={`${anek.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <a
          href="#conteudo"
          className="fixed left-4 top-4 z-[70] -translate-y-24 bg-projetor px-4 py-3 font-semibold text-sala transition-transform focus:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade"
        >
          {uiCopy[language].nav.skip}
        </a>
        <LanguageProvider language={language}>
          <ShutterProvider>{children}</ShutterProvider>
          <LanguagePrompt />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
