"use client";

import LanguageLink from "@/components/LanguageLink";
import { useLanguage } from "@/context/LanguageContext";

const LANGUAGES = [
  { id: "pt", label: "PT", name: "Português (PT)" },
  { id: "en", label: "EN", name: "English (EN)" },
] as const;

const TONES = {
  dark: { frame: "border-white/30", active: "bg-white text-black", idle: "text-white/75 hover:text-white", ring: "focus-visible:ring-grade" },
  light: { frame: "border-black/30", active: "bg-black text-white", idle: "text-black/70 hover:text-black", ring: "focus-visible:ring-mata" },
};

export default function LanguageToggle({ className = "", tone = "dark" }: { className?: string; tone?: keyof typeof TONES }) {
  const { lang } = useLanguage();
  const styles = TONES[tone];

  return (
    <div role="group" aria-label={lang === "pt" ? "Idioma do site" : "Site language"} className={`inline-grid h-[2.875rem] grid-cols-2 items-stretch border transition-colors ${styles.frame} ${className}`}>
      {LANGUAGES.map(({ id, label, name }) => (
        <LanguageLink
          key={id}
          language={id}
          aria-label={name}
          aria-current={lang === id ? "true" : undefined}
          className={`inline-flex min-w-11 items-center justify-center px-2 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 ${styles.ring} ${lang === id ? styles.active : styles.idle}`}
        >
          {label}
        </LanguageLink>
      ))}
    </div>
  );
}
