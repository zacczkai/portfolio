"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "framer-motion";
import { ViewTransition, useRef, type CSSProperties } from "react";
import AreaLink from "@/components/AreaLink";
import PreviewPauseToggle from "@/components/PreviewPauseToggle";
import ProjectPreview from "@/components/ProjectPreview";
import CinemaReel from "@/components/reel/CinemaReel";
import { useLanguage } from "@/context/LanguageContext";
import { mangaProject, type Project } from "@/data/projects";
import { getProjectLabel, uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";
import { keepWhole } from "@/lib/typography";

export default function VideoSection() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].video;

  return (
    <section id="video" data-tone="dark" aria-labelledby="video-title" className="bg-sala text-projetor">
      <header className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-8 pt-20 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,.7fr)] lg:items-end lg:gap-12 lg:px-12 lg:pb-10 lg:pt-28 xl:px-16">
        <h2 id="video-title" className="type-display text-[clamp(3.5rem,9vw,10rem)]">{copy.title}</h2>
        <p className="max-w-[46ch] text-pretty text-lg leading-relaxed text-projetor/80 lg:pb-2 lg:text-xl">{keepWhole(copy.description)}</p>
      </header>
      <CinemaReel />
      <VerticalPiece project={mangaProject} />
      <AreaLink area="video" />
    </section>
  );
}

function VerticalPiece({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].video;
  const projectCopy = project.copy[lang];
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const style = project.grade ? ({ "--grade": project.grade } as CSSProperties) : undefined;

  return (
    <article ref={ref} style={style} className="mx-auto flex max-w-[1600px] flex-col items-center gap-8 px-5 py-16 sm:px-8 md:flex-row md:justify-center md:gap-16 lg:py-20">
      <div className="aspect-[9/16] w-full max-w-[min(24rem,calc((100svh-8rem)*9/16))] shrink-0 md:w-[24rem]">
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <ProjectPreview
            project={project}
            language={lang}
            width={720}
            sizes="(max-width: 767px) 100vw, 24rem"
            label={projectCopy.title}
            className="h-full w-full"
            playing={isInView}
          />
        </ViewTransition>
      </div>
      <div className="max-w-[40ch]">
        <h3 className="type-display text-balance text-[clamp(2.5rem,5vw,5rem)]">{projectCopy.shortTitle}</h3>
        <p className="mt-2 text-sm text-projetor/65">{getProjectLabel(lang, project)}, {project.year}</p>
        <p className="mt-4 text-pretty text-lg leading-snug text-projetor/80">{projectCopy.summary}</p>
        {project.highlight && <p className="mt-3 text-sm font-semibold text-grade">{project.highlight[lang]}</p>}
        <Link
          href={localizePath(lang, `/projetos/${project.slug}`)}
          aria-label={`${copy.open}: ${projectCopy.title}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-grade decoration-2 underline-offset-4 hover:text-grade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade"
        >
          {copy.open}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <PreviewPauseToggle className="mt-6 flex w-fit" />
      </div>
    </article>
  );
}
