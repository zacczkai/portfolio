"use client";

import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import { setPreviewsPaused, usePreviewPause } from "@/hooks/usePreviewPause";
import { useStaticMedia } from "@/hooks/useStaticMedia";

const TONES = {
  dark: "border-white/30 bg-sala/70 backdrop-blur-sm text-projetor hover:border-projetor focus-visible:ring-grade",
  light: "border-black/30 text-black hover:border-black focus-visible:ring-mata",
};

export default function PreviewPauseToggle({ tone = "dark", className = "" }: { tone?: keyof typeof TONES; className?: string }) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].reel;
  const paused = usePreviewPause();
  // reduced motion and data saver never start the previews, so there is nothing to pause
  if (useStaticMedia()) return null;

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => setPreviewsPaused(!paused)}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${TONES[tone]} ${className}`}
    >
      {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      {paused ? copy.play : copy.pause}
    </button>
  );
}
