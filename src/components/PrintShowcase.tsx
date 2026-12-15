"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PhotoRow from "@/components/PhotoRow";
import { useLanguage } from "@/context/LanguageContext";
import { printProject } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";

export default function PrintShowcase() {
  const { lang } = useLanguage();
  const copy = printProject.copy[lang];
  if (printProject.media.kind !== "gallery") return null;
  const { images } = printProject.media;

  return (
    <div id="impressos" className="scroll-mt-16 border-t border-black/15">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,38rem)]">
          <header className="flex flex-col">
            <h3 className="type-display text-balance text-[clamp(2.5rem,5vw,5.5rem)]">{copy.shortTitle}</h3>
            <p className="mt-5 max-w-[46ch] text-pretty text-lg lg:mt-auto leading-snug text-black/70">{copy.summary}</p>
            <Link
              href={localizePath(lang, `/projetos/${printProject.slug}`)}
              aria-label={`${uiCopy[lang].design.open}: ${copy.title}`}
              className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sala focus-visible:ring-offset-2 focus-visible:ring-offset-mesa"
            >
              {uiCopy[lang].design.open}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </header>
          <PhotoRow images={images.slice(3)} language={lang} />
        </div>
        <div className="mt-3 sm:mt-4 lg:mt-6">
          <PhotoRow images={images.slice(0, 3)} language={lang} />
        </div>
      </div>
    </div>
  );
}
