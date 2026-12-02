"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ContactSheet, { type ContactSection } from "@/components/photos/ContactSheet";
import PhotoLightbox from "@/components/photos/PhotoLightbox";
import PhotoRing, { type RingItem } from "@/components/photos/PhotoRing";
import PhotosShell from "@/components/photos/PhotosShell";
import ShootTitle from "@/components/photos/ShootTitle";
import { useLanguage } from "@/context/LanguageContext";
import type { Photo, PhotoShoot } from "@/data/photos";
import { uiCopy } from "@/data/ui-copy";
import { usePhotoMode } from "@/hooks/usePhotoMode";
import { localizePath } from "@/lib/routes";

interface PhotosIndexProps {
  shoots: readonly PhotoShoot[];
  loosePhotos: readonly Photo[];
}

export default function PhotosIndex({ shoots, loosePhotos }: PhotosIndexProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;
  const { mode, canSwitch, setMode } = usePhotoMode();
  const [enlarged, setEnlarged] = useState<{ photos: readonly Photo[]; index: number } | null>(null);

  const items = useMemo<RingItem[]>(() => shoots.flatMap((shoot, step): RingItem[] => {
    const shared = { side: 0 as const, label: shoot.title[lang], href: localizePath(lang, `/fotos/${shoot.slug}`) };
    const extra = shoot.steps[1]?.[0];
    const cover = { ...shared, key: `${shoot.slug}-capa`, photo: shoot.cover, step };
    return extra ? [cover, { ...shared, key: `${shoot.slug}-extra`, photo: extra, step: null }] : [cover];
  }), [lang, shoots]);

  const sections: ContactSection[] = [
    ...shoots.map((shoot) => ({
      key: shoot.slug,
      title: <ShootTitle shoot={shoot} language={lang} />,
      count: `${shoot.photos.length} ${copy.count}`,
      photos: shoot.photos,
      coverId: shoot.cover.id,
      href: canSwitch ? localizePath(lang, `/fotos/${shoot.slug}`) : undefined,
      linkLabel: copy.openSequence,
    })),
    {
      key: "avulsas",
      title: copy.loose,
      count: `${loosePhotos.length} ${loosePhotos.length === 1 ? copy.photo.toLowerCase() : copy.count}`,
      photos: loosePhotos,
    },
  ];

  return (
    <PhotosShell mode={mode} canSwitch={canSwitch} onModeChange={setMode}>
      {mode === "sequence" ? (
        <PhotoRing
          items={items}
          stepCount={shoots.length}
          language={lang}
          title={copy.title}
          subtitle="Enzo Guerreiro"
          scrollHint={copy.scroll}
          stepsLabel={copy.index}
          stepLabels={shoots.map((shoot) => shoot.title[lang])}
          stepListStyle="names"
          showNames
          renderCaption={(step) => (
            <>
              <h2><ShootTitle shoot={shoots[step]} language={lang} /></h2>
              <p>{shoots[step].photos.length} {copy.count}</p>
              <Link href={localizePath(lang, `/fotos/${shoots[step].slug}`)}>{copy.open}</Link>
            </>
          )}
        />
      ) : (
        <>
          <h1 className="sr-only">{copy.title}</h1>
          <ContactSheet
            sections={sections}
            language={lang}
            enlargeLabel={copy.enlarge}
            headingLevel={2}
            onOpen={(photos, index) => setEnlarged({ photos, index })}
          />
        </>
      )}
      {enlarged && <PhotoLightbox photos={enlarged.photos} initialIndex={enlarged.index} language={lang} onClose={() => setEnlarged(null)} />}
    </PhotosShell>
  );
}
