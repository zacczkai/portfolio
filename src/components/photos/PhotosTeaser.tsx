"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";

export default function PhotosTeaser() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;

  return (
    <section id="fotos" className="fotos-teaser" aria-labelledby="fotos-teaser-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <h2 id="fotos-teaser-title">{copy.teaserTitle}</h2>
        <p>{copy.teaserBody}</p>
        <Link href="/fotos">{copy.teaserCta}</Link>
      </div>
    </section>
  );
}
