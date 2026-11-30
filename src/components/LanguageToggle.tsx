"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";
import { motion } from "framer-motion";

const TONES = {
  dark: "border-white/25 bg-black/30 text-white hover:border-white/70 hover:bg-white/10 focus-visible:ring-grade focus-visible:ring-offset-black",
  light: "border-black/25 bg-transparent text-black hover:border-black/70 focus-visible:ring-black focus-visible:ring-offset-white",
};

export default function LanguageToggle({ className = "", tone = "dark" }: { className?: string; tone?: keyof typeof TONES }) {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <motion.button
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      onClick={toggleLanguage}
      type="button"
      aria-label={lang === "pt" ? "Mudar idioma para inglês" : "Switch language to Portuguese"}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${TONES[tone]} ${className}`}
    >
      <Globe className="w-4 h-4" />
      <span className="text-sm font-medium uppercase">{lang}</span>
    </motion.button>
  );
}
