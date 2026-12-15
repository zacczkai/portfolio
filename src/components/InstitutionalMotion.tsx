"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "framer-motion";
import { ViewTransition, useEffect, useRef, useState } from "react";
import PreviewPauseToggle from "@/components/PreviewPauseToggle";
import ProjectPreview from "@/components/ProjectPreview";
import { useLanguage } from "@/context/LanguageContext";
import { institutionalVideos } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";

export default function InstitutionalMotion() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].institutional;
  const listRef = useRef<HTMLOListElement>(null);
  const isInView = useInView(listRef, { margin: "0px 0px -30% 0px" });
  const [activeId, setActiveId] = useState(institutionalVideos[0].id);

  useEffect(() => {
    const followsScroll = window.matchMedia("(hover: none), (max-width: 1023px)");
    const cards = listRef.current?.querySelectorAll<HTMLElement>("[data-video]");
    if (!cards) return;

    const observer = new IntersectionObserver((entries) => {
      if (!followsScroll.matches) return;
      const visible = entries.find((entry) => entry.isIntersecting)?.target as HTMLElement | undefined;
      if (visible?.dataset.video) setActiveId(visible.dataset.video);
    }, { threshold: 0.62 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="type-display text-[clamp(2.5rem,5vw,5.5rem)]">{copy.videoTitle}</h3>
        <PreviewPauseToggle tone="light" className="lg:mb-2" />
      </div>
      {/* flex-grow follows each aspect ratio, so landscape and portrait frames share one height */}
      <ol ref={listRef} className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-6">
        {institutionalVideos.map((project) => {
          const projectCopy = project.copy[lang];
          const { width, height } = project.media.aspectRatio;
          const isPortrait = project.media.orientation === "portrait";
          return (
            <li
              key={project.id}
              data-video={project.id}
              style={{ flexGrow: width / height }}
              className={`min-w-0 lg:basis-0 ${isPortrait ? "w-full max-w-sm self-center lg:max-w-none lg:self-start" : ""}`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActiveId(project.id);
              }}
              onFocusCapture={() => setActiveId(project.id)}
            >
              <div style={{ aspectRatio: `${width} / ${height}` }}>
                <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
                  <ProjectPreview
                    project={project}
                    language={lang}
                    width={isPortrait ? 720 : 1440}
                    sizes={isPortrait ? "(max-width: 1023px) 90vw, 18vw" : "(max-width: 1023px) 100vw, 56vw"}
                    label={projectCopy.title}
                    className="h-full w-full"
                    playing={isInView && project.id === activeId}
                  />
                </ViewTransition>
              </div>
              <Link
                href={localizePath(lang, `/projetos/${project.slug}`)}
                aria-label={`${copy.open}: ${projectCopy.title}`}
                className="mt-3 flex min-h-11 items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mata"
              >
                <span className="text-xl font-semibold leading-tight">{projectCopy.shortTitle}</span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <p className="max-w-[56ch] text-pretty text-sm leading-snug text-black/65">{projectCopy.summary}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
