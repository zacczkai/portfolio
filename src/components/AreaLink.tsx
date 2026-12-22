"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectsByArea, type ProjectArea } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";

const TONES: Record<ProjectArea, string> = {
  video: "border-white/15 text-projetor hover:bg-white/5 focus-visible:ring-grade",
  design: "border-black/15 text-black hover:bg-black/5 focus-visible:ring-mata",
};

/** Closes a home section: the home shows a selection, the rest is one click away. */
export default function AreaLink({ area }: { area: ProjectArea }) {
  const { lang } = useLanguage();
  const [before, after] = uiCopy[lang].projects.seeAll[area];

  return (
    <Link
      href={localizePath(lang, `/projetos#${area}`)}
      className={`group block border-t transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${TONES[area]}`}
    >
      <span className="mx-auto flex min-h-24 max-w-[1600px] items-center justify-between gap-6 px-5 py-6 text-xl font-semibold sm:px-8 sm:text-2xl lg:px-12 xl:px-16">
        {before} {getProjectsByArea(area).length} {after}
        <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
