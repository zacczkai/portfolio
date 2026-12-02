import { Analytics } from "@vercel/analytics/next";
import { Anek_Latin, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import LanguagePrompt from "@/components/LanguagePrompt";
import { ShutterProvider } from "@/components/photos/Shutter";
import { LanguageProvider } from "@/context/LanguageContext";
import type { Language } from "@/data/projects";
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
        <LanguageProvider language={language}>
          <ShutterProvider>{children}</ShutterProvider>
          <LanguagePrompt />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
