"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Language } from "@/data/projects";

const LanguageContext = createContext<Language | undefined>(undefined);

/** The language comes from the address: each root layout sets its own. */
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const lang = useContext(LanguageContext);
  if (lang === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return { lang };
}
