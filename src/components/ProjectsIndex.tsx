"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectsByArea, PROJECT_AREAS, type Language, type Project } from "@/data/projects";
import { getProjectLabel, uiCopy } from "@/data/ui-copy";
import { getProjectCover } from "@/lib/project-cover";
import { localizePath } from "@/lib/routes";
import { keepWhole } from "@/lib/typography";

type CardShape = "full" | "wide" | "tall";

const SHAPES: Record<CardShape, { item: string; frame: string; sizes: string }> = {
  full: { item: "col-span-2 lg:col-span-6", frame: "aspect-[963/400]", sizes: "100vw" },
  wide: { item: "col-span-2 lg:col-span-3", frame: "aspect-[16/9]", sizes: "(max-width: 1023px) 100vw, 50vw" },
  tall: { item: "lg:col-span-2", frame: "aspect-[4/5]", sizes: "(max-width: 1023px) 50vw, 33vw" },
};
const SHAPE_ORDER: CardShape[] = ["full", "wide", "tall"];

function getShape({ media }: Project): CardShape {
  if (media.kind === "video") return media.orientation === "landscape" ? "wide" : "tall";
  if (media.layout === "bleed") return "full";
  return media.layout ? "wide" : "tall";
}

export default function ProjectsIndex() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].projects;

  return (
    <main className="min-h-screen bg-sala text-projetor">
      <Navbar />
      <div id="conteudo" tabIndex={-1} className="mx-auto max-w-[1600px] px-5 pb-20 pt-28 outline-none sm:px-8 lg:px-12 lg:pb-28 lg:pt-36 xl:px-16">
        <h1 className="type-display text-balance text-[clamp(3.5rem,9vw,10rem)]">{copy.title}</h1>
        <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-projetor/80 lg:text-xl">{keepWhole(copy.description)}</p>
        {PROJECT_AREAS.map((area) => (
          <section key={area} id={area} aria-labelledby={`${area}-title`} className="scroll-mt-20 pt-16 lg:pt-24">
            <h2 id={`${area}-title`} className="type-display text-[clamp(2.5rem,5vw,5.5rem)]">{copy.areas[area]}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-10 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-12">
              {[...getProjectsByArea(area)]
                .sort((a, b) => SHAPE_ORDER.indexOf(getShape(a)) - SHAPE_ORDER.indexOf(getShape(b)))
                .map((project) => <ProjectCard key={project.id} project={project} language={lang} />)}
            </ul>
          </section>
        ))}
      </div>
      <Contact />
    </main>
  );
}

function ProjectCard({ project, language }: { project: Project; language: Language }) {
  const copy = project.copy[language];
  const shape = SHAPES[getShape(project)];
  const cover = (
    <div className={`relative overflow-hidden bg-white/5 ${shape.frame}`}>
      <Image
        src={getProjectCover(project, 1440)}
        alt=""
        fill
        sizes={shape.sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      />
    </div>
  );

  return (
    <li className={shape.item}>
      <Link
        href={localizePath(language, `/projetos/${project.slug}`)}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor focus-visible:ring-offset-4 focus-visible:ring-offset-sala"
      >
        {project.media.kind === "video"
          ? <ViewTransition name={`project-${project.slug}`} share="morph" default="none">{cover}</ViewTransition>
          : cover}
        <h3 className="mt-3 text-balance text-lg font-semibold leading-tight sm:text-xl">{keepWhole(copy.shortTitle)}</h3>
        <p className="mt-1 text-sm text-projetor/70">{getProjectLabel(language, project)}, {project.year}</p>
      </Link>
    </li>
  );
}
