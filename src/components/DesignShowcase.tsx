"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { designProjects } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectCover } from "@/lib/project-cover";
import { localizePath } from "@/lib/routes";

const GUTTER = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sala focus-visible:ring-offset-2 focus-visible:ring-offset-mesa";

/** Covers only. The full carousels live on each case page, so the home stays short. */
export default function DesignShowcase() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].design;

  return (
    <div>
      <div className={`${GUTTER} py-14 lg:py-20`}>
        <h3 className="type-display text-[clamp(2.5rem,5vw,5.5rem)]">{copy.carouselsTitle}</h3>

        <ul className="scrollbar-none mt-8 grid gap-x-3 max-sm:-mx-5 max-sm:snap-x max-sm:auto-cols-[62vw] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:scroll-px-5 max-sm:px-5 sm:grid-cols-3 sm:gap-x-5 lg:mt-10 lg:gap-x-6">
          {designProjects.map((project) => {
            const projectCopy = project.copy[lang];
            if (project.media.kind !== "gallery") return null;

            return (
              <li key={project.id} className="max-sm:snap-start">
                <Link href={localizePath(lang, `/projetos/${project.slug}`)} className={`group block ${FOCUS}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-black/5">
                    <Image
                      src={getProjectCover(project, 1440)}
                      alt=""
                      fill
                      quality={95}
                      sizes="(max-width: 639px) 62vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-balance text-lg font-semibold leading-tight sm:text-xl">{projectCopy.shortTitle}</h4>
                      <p className="mt-1 hidden text-pretty text-sm leading-snug text-black/65 sm:block">{projectCopy.summary}</p>
                      <p className="mt-1 text-sm text-black/60">{copy.carouselLabel}, {project.media.images.length} {copy.slideUnit}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
