"use client";

import Image from "next/image";
import { ShutterLink } from "@/components/photos/Shutter";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import { cloudinaryPhotoLoader } from "@/lib/cloudinary";
import type { TeaserPhoto } from "@/lib/photo-teaser";
import { localizePath } from "@/lib/routes";

export default function PhotosTeaser({ photos }: { photos: readonly TeaserPhoto[] }) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;

  return (
    <section id="fotos" data-tone="light" className="fotos-teaser" aria-labelledby="fotos-teaser-title">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <h2 id="fotos-teaser-title">{copy.teaserTitle}</h2>
        <div className="fotos-teaser-intro">
          <p>{copy.teaserBody}</p>
          <ShutterLink href={localizePath(lang, "/fotos")} className="fotos-teaser-cta">{copy.teaserCta}</ShutterLink>
        </div>
        {/* flex-grow follows each aspect ratio, so the photos share one height and none is cropped */}
        <ul className="fotos-teaser-row">
          {photos.map(({ slug, title, photo }) => (
            <li key={slug} style={{ flexGrow: photo.width / photo.height }}>
              <ShutterLink href={localizePath(lang, `/fotos/${slug}`)} className="fotos-teaser-photo">
                <Image
                  loader={cloudinaryPhotoLoader}
                  src={photo.src}
                  alt={photo.alt[lang]}
                  width={photo.width}
                  height={photo.height}
                  sizes={photo.width > photo.height ? "(max-width: 767px) 80vw, 42vw" : "(max-width: 767px) 55vw, 20vw"}
                />
                <span>{title[lang]}</span>
              </ShutterLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
