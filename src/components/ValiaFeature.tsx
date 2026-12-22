"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { valiaProject } from "@/data/projects";
import { getProjectLabel, uiCopy } from "@/data/ui-copy";
import { getWhatsAppUrl } from "@/lib/contact";
import { localizePath } from "@/lib/routes";

/** Valia keeps its own palette here, apart from the gray of the work around it. */
export default function ValiaFeature() {
  const { lang } = useLanguage();
  const copy = valiaProject.copy[lang];
  if (valiaProject.media.kind !== "image") return null;
  const { image } = valiaProject.media;
  const href = localizePath(lang, `/projetos/${valiaProject.slug}`);

  return (
    <article id="valia" className="scroll-mt-14 overflow-hidden bg-[#E6EAE4] text-[#29422F]">
      <div className="mx-auto grid max-w-[1600px] gap-x-12 gap-y-10 px-5 pt-14 sm:px-8 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:px-12 lg:pt-20 xl:px-16">
        <header className="flex flex-col items-start lg:pb-20">
          <Image src="/images/valia/simbolo.svg" alt="" width={96} height={96} unoptimized className="-ml-3 h-20 w-20 lg:h-24 lg:w-24" />
          <h3 className="type-display mt-4 text-balance text-[clamp(2.5rem,5vw,5.5rem)]">{copy.shortTitle}</h3>
          <p className="mt-3 text-sm text-[#29422F]/80">{getProjectLabel(lang, valiaProject)}, {valiaProject.year}</p>
          <div className="mt-5 max-w-[48ch] space-y-3 text-pretty text-lg leading-snug">
            {copy.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={href}
              aria-label={`${uiCopy[lang].design.open}: ${copy.title}`}
              className="inline-flex min-h-12 items-center gap-2 bg-[#29422F] px-5 font-semibold text-[#FFFEFA] transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29422F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E6EAE4]"
            >
              {uiCopy[lang].design.open}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {valiaProject.action && (
              <a
                href={getWhatsAppUrl(valiaProject.action.message[lang])}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center font-semibold underline decoration-2 underline-offset-4 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29422F]"
              >
                {valiaProject.action.label[lang]}
              </a>
            )}
          </div>
          <p className="mt-6 text-sm text-[#29422F]/80">{uiCopy[lang].design.sampleData}</p>
        </header>
        <div className="relative min-h-[18rem] self-end sm:min-h-[26rem] lg:min-h-[36rem]">
          <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute left-0 top-0 block w-[150%] overflow-hidden rounded-tl-xl border-l border-t border-[#CBD5C9] sm:w-[125%]">
            <Image src={image.src} alt="" width={image.size?.width ?? 2400} height={image.size?.height ?? 1500} quality={95} sizes="(max-width: 1023px) 130vw, 75vw" className="h-auto w-full" />
          </Link>
        </div>
      </div>
    </article>
  );
}
