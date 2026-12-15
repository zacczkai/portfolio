"use client";

import { useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useCallback, useRef, useState, type CSSProperties } from "react";
import ReelTake from "@/components/reel/ReelTake";
import Link from "next/link";
import PreviewPauseToggle from "@/components/PreviewPauseToggle";
import ReelTimeline from "@/components/reel/ReelTimeline";
import { useLanguage } from "@/context/LanguageContext";
import { reelProjects } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { useStaticMedia } from "@/hooks/useStaticMedia";
import { getActiveTake, getTakeScrollProgress } from "@/lib/reel";
import { localizePath } from "@/lib/routes";

export default function CinemaReel() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].reel;
  const sectionRef = useRef<HTMLElement>(null);
  const isStatic = useStaticMedia();
  const isInView = useInView(sectionRef, { margin: "-40% 0px 0px 0px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const time = useMotionValue(reelProjects[0].media.preview.start);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, [0, 1], [0, reelProjects.length]);

  useMotionValueEvent(position, "change", (value) => {
    setActiveIndex(getActiveTake(value, reelProjects.length));
  });

  const goToTake = useCallback((index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + distance * getTakeScrollProgress(index, reelProjects.length), behavior: "smooth" });
  }, []);

  const style = {
    "--reel-takes": reelProjects.length,
    "--grade": reelProjects[activeIndex].grade,
  } as CSSProperties;

  return (
    <section ref={sectionRef} data-static={isStatic || undefined} style={style} className="reel relative bg-sala">
      {/* inactive takes are inert while the reel plays, so every film stays reachable from this list */}
      <nav aria-label={copy.all} className="reel-index">
        <ul>
          {reelProjects.map((project) => (
            <li key={project.id}>
              <Link href={localizePath(lang, `/projetos/${project.slug}`)}>{copy.view}: {project.copy[lang].title}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="reel-stage sticky top-0 h-svh overflow-hidden">
        <PreviewPauseToggle className="absolute right-5 top-[4.5rem] z-20 sm:right-8 lg:right-12 lg:top-24 xl:right-16" />
        {reelProjects.map((project, index) => (
          <ReelTake
            key={project.id}
            project={project}
            index={index}
            isLast={index === reelProjects.length - 1}
            language={lang}
            isActive={index === activeIndex}
            isPlaying={isInView && index === activeIndex}
            isStatic={isStatic}
            position={position}
            time={time}
            viewLabel={copy.view}
          />
        ))}

        <ReelTimeline
          takes={reelProjects}
          language={lang}
          activeIndex={activeIndex}
          position={position}
          time={time}
          label={copy.timeline}
          goToLabel={copy.goTo}
          ofLabel={uiCopy[lang].case.of}
          onSelect={goToTake}
        />
      </div>
    </section>
  );
}
