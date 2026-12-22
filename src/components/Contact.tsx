"use client";

import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BEHANCE, getWhatsAppUrl, LINKEDIN, TIKTOK } from "@/lib/contact";
import { RESUMES } from "@/lib/resumes";
import { uiCopy } from "@/data/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "enzoguerreiro05@gmail.com";
const SOCIAL_LINK = "inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor";
const ACTION = "inline-flex min-h-12 items-center gap-2.5 border border-white/30 px-5 text-base font-semibold transition-colors hover:border-projetor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor focus-visible:ring-offset-2 focus-visible:ring-offset-sala";

type CopyState = "idle" | "copied" | "failed";

export default function Contact() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].contact;
  const otherLanguage = lang === "pt" ? "en" : "pt";
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetRef.current), []);

  // mailto fails silently when no mail app is set up, so the address can also be copied
  const copyEmail = async () => {
    window.clearTimeout(resetRef.current);
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    resetRef.current = window.setTimeout(() => setCopyState("idle"), 4000);
  };

  return (
    <footer id="contato" data-tone="dark" className="scroll-mt-16 border-t border-white/15 bg-sala text-projetor">
      <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-20 sm:px-8 sm:pt-28 lg:px-12 xl:px-16">
        <h2 className="type-display max-w-[16ch] text-balance text-[length:clamp(3.25rem,min(11vw,20svh),13rem)]">{copy.title}</h2>
        <a
          href={`mailto:${EMAIL}`}
          className="group mt-10 inline-flex min-h-14 flex-wrap items-center gap-x-4 gap-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor"
        >
          <span className="inline-flex items-center gap-2 text-[clamp(1.5rem,2.6vw,2.5rem)] font-semibold underline decoration-2 underline-offset-8">
            {copy.cta}<ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="break-all text-base text-penumbra sm:text-lg">{EMAIL}</span>
        </a>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={getWhatsAppUrl(copy.whatsappMessage)} target="_blank" rel="noreferrer" className={ACTION}>
            WhatsApp<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button type="button" onClick={copyEmail} className={`${ACTION} cursor-pointer`}>
            {copyState === "copied" ? <Check className="h-4 w-4 text-grade" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copyState === "copied" ? copy.copied : copy.copyEmail}
          </button>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className={ACTION}>
            LinkedIn<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={RESUMES[lang].href} download={RESUMES[lang].fileName} className={ACTION}>
            <Download className="h-4 w-4" aria-hidden="true" />{copy.resume}
          </a>
          <a
            href={RESUMES[otherLanguage].href}
            download={RESUMES[otherLanguage].fileName}
            hrefLang={otherLanguage}
            className="inline-flex min-h-12 items-center px-2 text-base underline decoration-white/40 underline-offset-4 hover:decoration-projetor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor"
          >
            {copy.otherResume}
          </a>
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm text-penumbra">
          {copyState === "failed" && copy.copyFailed}
          {copyState === "copied" && <span className="sr-only">{copy.copied}</span>}
        </p>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-6 font-medium">
            <a className={SOCIAL_LINK} href={BEHANCE} target="_blank" rel="noreferrer">Behance</a>
            <a className={SOCIAL_LINK} href={TIKTOK} target="_blank" rel="noreferrer">TikTok</a>
          </div>
          <p className="text-penumbra">© {new Date().getFullYear()} Enzo Guerreiro. {copy.rights}</p>
        </div>
      </div>
    </footer>
  );
}
