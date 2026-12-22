"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PhotoRow from "@/components/PhotoRow";
import { useLanguage } from "@/context/LanguageContext";
import { identityProject } from "@/data/projects";
import { getProjectLabel, uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";
import { keepWhole } from "@/lib/typography";

const sections = identityProject.sections ?? [];
const palette = sections.flatMap(({ blocks = [] }) => blocks).find((block) => block.kind === "colors");
const posts = sections.flatMap(({ blocks = [] }) => blocks).find((block) => block.kind === "images" && block.phone === "scroll");

export default function IdentityFeature() {
  const { lang } = useLanguage();
  const copy = identityProject.copy[lang];
  if (identityProject.media.kind !== "image") return null;
  const { image } = identityProject.media;
  const href = localizePath(lang, `/projetos/${identityProject.slug}`);

  return (
    <article id="identidade" className="scroll-mt-14">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[963/400] max-h-[78svh] w-full overflow-hidden">
        <Image src={image.src} alt="" fill quality={95} sizes="100vw" className="object-cover" />
      </Link>
      {palette?.kind === "colors" && (
        <div className="grid h-8 auto-cols-fr grid-flow-col sm:h-12" aria-hidden="true">
          {palette.groups.flatMap(({ colors }) => colors).map((color) => <span key={color} style={{ backgroundColor: color }} />)}
        </div>
      )}
      <div className="mx-auto grid max-w-[1600px] gap-x-12 gap-y-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20 xl:px-16">
        <header className="flex flex-col">
          <h3 className="type-display text-balance text-[clamp(2.5rem,5vw,5.5rem)]">{keepWhole(copy.shortTitle)}</h3>
          <p className="mt-3 text-sm text-black/60">{getProjectLabel(lang, identityProject)}, {identityProject.year}</p>
          <div className="mt-5 max-w-[52ch] space-y-3 text-pretty text-lg leading-snug text-black/75 lg:mt-auto lg:pt-10">
            {copy.description.map((paragraph) => <p key={paragraph}>{keepWhole(paragraph)}</p>)}
          </div>
          <Link
            href={href}
            aria-label={`${uiCopy[lang].design.open}: ${copy.title}`}
            className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sala focus-visible:ring-offset-2 focus-visible:ring-offset-mesa"
          >
            {uiCopy[lang].design.open}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>
        {posts?.kind === "images" && <PhotoRow images={posts.images} language={lang} phone="scroll" />}
      </div>
    </article>
  );
}
