"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { featuredProjects, identityProject, valiaProject, designProjects, type Project } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { getProjectCover } from "@/lib/project-cover";
import { RESUMES } from "@/lib/resumes";
import { keepWhole } from "@/lib/typography";

const GUTTER = "px-5 sm:px-8 lg:px-12 xl:px-16";
const BUTTON = "inline-flex min-h-12 items-center gap-3 px-5 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mata focus-visible:ring-offset-2 focus-visible:ring-offset-folha";

export default function Hero() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].hero;

  return (
    <section id="inicio" data-tone="light" className="flex min-h-svh flex-col bg-folha pt-16 text-black lg:pt-20">
      <h1 id="conteudo" tabIndex={-1} className={`hero-name ${GUTTER} mt-4 font-bold uppercase leading-[0.8] outline-none [font-stretch:75%]`}>
        Enzo <br className="sm:hidden" />Guerreiro
      </h1>

      {/* the photo column takes its width from the free height, so the portrait is never cropped again */}
      <div className="mt-6 grid flex-1 md:grid-rows-[1fr_auto] md:grid-cols-[minmax(0,1fr)_clamp(17rem,calc((100svh-19rem)*776/1080),40vw)] lg:mt-8">
        <div className={`${GUTTER} flex min-w-0 flex-col pb-6`}>
          <div className="my-auto">
            <p className="max-w-[22ch] text-balance text-[clamp(1.75rem,3.2vw,3.5rem)] font-semibold leading-[1.05]">{copy.title}</p>
            <p className="mt-5 max-w-[58ch] text-pretty text-lg leading-relaxed text-black/75">{keepWhole(copy.description)}</p>
            <p className="mt-3 text-pretty text-base text-black/60">{copy.availability}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contato" className={`${BUTTON} bg-black text-white hover:bg-mata`}>{copy.contactCta}</a>
              <a
                href={RESUMES[lang].href}
                download={RESUMES[lang].fileName}
                className={`${BUTTON} border border-black/30 hover:border-black`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {copy.downloadCv}
              </a>
            </div>
          </div>
          <a
            href="#video"
            className="scroll-cue mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-base font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mata"
          >
            {copy.scrollCue}<ArrowDown className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
        {/* on phones the doors come first, so the work is one swipe away; the portrait stops at about half the screen */}
        <div className="relative order-3 aspect-[4/5] max-h-[58svh] w-full self-end md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-[776/1080] md:max-h-none">
          <Image
            src="/images/retrato-enzo.jpg"
            alt={copy.photoAlt}
            fill
            priority
            quality={95}
            sizes="(max-width: 767px) 100vw, 40vw"
            className="object-cover object-top"
          />
        </div>
        <nav aria-label={copy.doorsLabel} className="order-2 grid md:order-none md:col-start-1 xl:grid-cols-2">
          <Door href="#video" copy={copy.video} projects={featuredProjects} className="bg-sala" />
          <Door href="#design" copy={copy.design} projects={[identityProject, valiaProject, designProjects[0]]} className="bg-mata" />
        </nav>
      </div>
    </section>
  );
}

interface DoorProps {
  href: string;
  copy: { title: string; description: string };
  projects: readonly Project[];
  className: string;
}

function Door({ href, copy, projects, className }: DoorProps) {
  return (
    <a
      href={href}
      className={`group flex items-center justify-between gap-6 py-6 text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white ${GUTTER} ${className}`}
    >
      <span className="min-w-0">
        <span className="flex items-center gap-3 text-[clamp(1.75rem,2.6vw,2.75rem)] font-bold leading-none">
          {copy.title}
          <ArrowDown className="h-6 w-6 shrink-0 transition-transform group-hover:translate-y-1" aria-hidden="true" />
        </span>
        <span className="mt-2 block text-base text-white/80">{keepWhole(copy.description)}</span>
      </span>
      <span className="hidden shrink-0 gap-2 min-[1700px]:flex" aria-hidden="true">
        {projects.map((project) => (
          <span key={project.id} className="relative block h-20 w-16 overflow-hidden">
            <Image src={getProjectCover(project, 480)} alt="" fill sizes="64px" className="object-cover" />
          </span>
        ))}
      </span>
    </a>
  );
}
