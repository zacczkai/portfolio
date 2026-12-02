"use client";

import { ShutterLink } from "@/components/photos/Shutter";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import { localizePath } from "@/lib/routes";

export default function PhotosTeaser() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;

  return (
    <section id="fotos" data-tone="light" className="fotos-teaser" aria-labelledby="fotos-teaser-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <h2 id="fotos-teaser-title">{copy.teaserTitle}</h2>
        <p>{copy.teaserBody}</p>
        <ShutterLink href={localizePath(lang, "/fotos")}>{copy.teaserCta}</ShutterLink>
      </div>
    </section>
  );
}
