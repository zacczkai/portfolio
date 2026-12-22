import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ColorPalette from "@/components/ColorPalette";
import PhotoRow from "@/components/PhotoRow";
import type { CaseBlock, CaseSection, Language } from "@/data/projects";
import { localizePath } from "@/lib/routes";
import { keepWhole } from "@/lib/typography";

export default function CaseSections({ sections, language }: { sections: readonly CaseSection[]; language: Language }) {
  return sections.map(({ title, body, blocks, link }) => (
    <section key={title.pt} className="border-t border-white/15 py-12 lg:py-20">
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">
        <h2 className="type-display text-balance text-[clamp(2.25rem,4.5vw,4.5rem)]">{title[language]}</h2>
        <div className="max-w-[62ch] space-y-4 text-pretty text-lg leading-relaxed text-projetor/85">
          {body[language].map((paragraph) => <p key={paragraph}>{keepWhole(paragraph)}</p>)}
        </div>
      </div>
      {blocks && (
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-12">
          {blocks.map((block, index) => <Block key={index} block={block} language={language} />)}
        </div>
      )}
      {link && (
        <Link
          href={localizePath(language, `/projetos/${link.slug}`)}
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-lg font-semibold underline decoration-grade decoration-2 underline-offset-4 hover:text-grade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade"
        >
          {link.label[language]}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </section>
  ));
}

function Block({ block, language }: { block: CaseBlock; language: Language }) {
  if (block.kind === "colors") return <ColorPalette groups={block.groups} language={language} />;

  return (
    <div className={`min-w-0 ${block.size === "small" ? "max-w-xl" : ""}`}>
      {block.layout === "circles" ? (
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-7 sm:gap-4 lg:gap-6">
          {block.images.map((asset) => (
            <li key={asset.src} className="relative aspect-square overflow-hidden rounded-full">
              <Image src={asset.src} alt={asset.alt[language]} fill sizes="(max-width: 639px) 22vw, 13vw" className="scale-[1.04] object-cover" />
            </li>
          ))}
        </ul>
      ) : (
        <PhotoRow images={block.images} language={language} phone={block.phone} />
      )}
      {block.caption && <p className="mt-3 text-sm text-projetor/65">{block.caption[language]}</p>}
    </div>
  );
}
