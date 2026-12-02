"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { institutionalProjects, personalProjects, type Project } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { getProjectCover } from "@/lib/project-cover";

const GUTTER = "px-5 sm:px-8 lg:px-12 xl:px-16";
const BUTTON = "inline-flex min-h-12 items-center gap-3 px-5 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mata focus-visible:ring-offset-2 focus-visible:ring-offset-folha";

const RESUMES = {
  pt: { href: "/curriculo-enzo-guerreiro.pdf", fileName: "Curriculo-Enzo-Guerreiro.pdf" },
  en: { href: "/resume-enzo-guerreiro.pdf", fileName: "Resume-Enzo-Guerreiro.pdf" },
};

export default function Hero() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].hero;
  const otherLanguage = lang === "pt" ? "en" : "pt";

  return (
    <section id="inicio" data-tone="light" className="flex min-h-svh flex-col bg-folha pt-16 text-black lg:pt-20">
      <h1 className={`hero-name ${GUTTER} mt-4 font-bold uppercase leading-[0.8] [font-stretch:75%]`}>
        Enzo <br className="sm:hidden" />Guerreiro
      </h1>

      {/* the photo column takes its width from the free height, so the portrait is never cropped again */}
      <div className="mt-6 grid flex-1 md:grid-rows-[1fr_auto] md:grid-cols-[minmax(0,1fr)_clamp(17rem,calc((100svh-19rem)*776/1080),40vw)] lg:mt-8">
        <div className={`${GUTTER} flex min-w-0 flex-col justify-center pb-8`}>
          <p className="max-w-[22ch] text-balance text-[clamp(1.75rem,3.2vw,3.5rem)] font-semibold leading-[1.05]">{copy.title}</p>
          <p className="mt-5 max-w-[58ch] text-pretty text-lg leading-relaxed text-black/75">{copy.description}</p>
          <p className="mt-3 text-base text-black/60">{copy.availability}</p>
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
            <a
              href={RESUMES[otherLanguage].href}
              download={RESUMES[otherLanguage].fileName}
              hrefLang={otherLanguage}
              className="inline-flex min-h-12 items-center sm:px-2 text-base underline decoration-black/40 underline-offset-4 hover:decoration-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mata"
            >
              {copy.downloadOtherCv}
            </a>
          </div>
        </div>
        <div className="relative aspect-[776/1080] self-end md:col-start-2 md:row-span-2 md:row-start-1">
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
        <nav aria-label={copy.doorsLabel} className="grid md:col-start-1 xl:grid-cols-2">
          <Door href="#institucional" copy={copy.institutional} projects={institutionalProjects.slice(0, 3)} className="bg-mata" />
          <Door href="#pessoal" copy={copy.personal} projects={personalProjects.slice(0, 3)} className="bg-sala" />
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
        <span className="mt-2 block text-base text-white/80">{copy.description}</span>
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
