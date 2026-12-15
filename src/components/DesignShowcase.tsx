"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { designProjects } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { useLanguage } from "@/context/LanguageContext";
import { localizePath } from "@/lib/routes";

const GUTTER = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sala focus-visible:ring-offset-2 focus-visible:ring-offset-mesa";

/** Covers only. The full carousels live on each case page, so the home stays short enough to reach the personal work. */
export default function DesignShowcase() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].design;

  return (
    <div id="design" className="scroll-mt-16 border-t border-black/15">
      <div className={`${GUTTER} py-14 lg:py-20`}>
        <header className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,.6fr)] lg:items-end lg:gap-12">
          <h3 className="type-display text-[clamp(2.5rem,5vw,5.5rem)]">{copy.title}</h3>
          <p className="max-w-[38ch] text-pretty text-lg leading-snug text-black/70 lg:justify-self-end lg:pb-1">{copy.description}</p>
        </header>

        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
          {designProjects.map((project, index) => {
            const projectCopy = project.copy[lang];
            const cover = project.media.kind === "gallery" ? project.media.images[0] : project.media.kind === "image" ? project.media.image : null;
            if (!cover) return null;
            const kind = project.media.kind === "gallery"
              ? `${copy.carouselLabel}, ${project.media.images.length} ${copy.slideUnit}`
              : copy.postLabel;

            return (
              <li key={project.id}>
                <Link href={localizePath(lang, `/projetos/${project.slug}`)} className={`group block ${FOCUS}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-black/5">
                    <Image
                      src={cover.src}
                      alt=""
                      fill
                      priority={index < 3}
                      quality={95}
                      sizes="(max-width: 1023px) 46vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-balance text-lg font-semibold leading-tight sm:text-xl">{projectCopy.shortTitle}</h4>
                      <p className="mt-1 hidden text-pretty text-sm leading-snug text-black/65 sm:block">{projectCopy.summary}</p>
                      <p className="mt-1 text-sm text-black/60">{kind}</p>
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
