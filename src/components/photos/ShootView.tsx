"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ContactSheet from "@/components/photos/ContactSheet";
import PhotoLightbox from "@/components/photos/PhotoLightbox";
import PhotoRing, { type RingItem } from "@/components/photos/PhotoRing";
import PhotosShell from "@/components/photos/PhotosShell";
import ShootTitle from "@/components/photos/ShootTitle";
import { useLanguage } from "@/context/LanguageContext";
import type { Photo, PhotoShoot } from "@/data/photos";
import { uiCopy } from "@/data/ui-copy";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePhotoMode } from "@/hooks/usePhotoMode";
import { localizePath } from "@/lib/routes";

interface ShootViewProps {
  shoot: PhotoShoot;
  next: Pick<PhotoShoot, "slug" | "title">;
}

export default function ShootView({ shoot, next }: ShootViewProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;
  const { mode, canSwitch, setMode } = usePhotoMode();
  const isWide = useMediaQuery("(min-width: 1024px)", true);
  const [enlarged, setEnlarged] = useState<{ photos: readonly Photo[]; index: number } | null>(null);
  const selection = useMemo(() => shoot.steps.flat(), [shoot]);
  const steps = useMemo(() => (isWide ? shoot.steps : selection.map((photo) => [photo])), [isWide, selection, shoot]);

  const items = useMemo<RingItem[]>(() => steps.flatMap((step, stepIndex) => step.map((photo, half): RingItem => ({
    key: photo.id,
    photo,
    step: stepIndex,
    side: step.length === 1 ? 0 : half === 0 ? -1 : 1,
    label: `${copy.enlarge}: ${photo.alt[lang]}`,
  }))), [copy.enlarge, lang, steps]);

  const indexInSelection = (photo: Photo) => selection.findIndex(({ id }) => id === photo.id);
  const stepNumbers = steps.map((step) => step.map((photo) => indexInSelection(photo) + 1).join(` ${copy.and} `));
  const query = mode === "contact" && canSwitch ? "?ver=contato" : "";
  const titleContent = <ShootTitle shoot={shoot} language={lang} />;
  const count = `${shoot.photos.length} ${copy.count}`;

  return (
    <PhotosShell mode={mode} canSwitch={canSwitch} onModeChange={setMode} backHref={localizePath(lang, `/fotos${query}`)}>
      {mode === "sequence" ? (
        <PhotoRing
          key={isWide ? "wide" : "narrow"}
          items={items}
          stepCount={steps.length}
          language={lang}
          title={shoot.title[lang]}
          titleContent={titleContent}
          subtitle={count}
          scrollHint={copy.scroll}
          stepsLabel={copy.steps}
          stepLabels={stepNumbers.map((number) => `${copy.photo} ${number}`)}
          stepListStyle="ticks"
          onOpen={(photo) => setEnlarged({ photos: selection, index: indexInSelection(photo) })}
          renderCaption={(step) => (
            <>
              <h2>{titleContent}</h2>
              <p>{stepNumbers[step]} {copy.of} {selection.length}</p>
            </>
          )}
        />
      ) : (
        <ContactSheet
          sections={[{ key: shoot.slug, title: titleContent, count, photos: shoot.photos, coverId: shoot.cover.id }]}
          language={lang}
          enlargeLabel={copy.enlarge}
          headingLevel={1}
          onOpen={(photos, index) => setEnlarged({ photos, index })}
        />
      )}
      <Link href={localizePath(lang, `/fotos/${next.slug}${query}`)} className="fotos-next">
        <span>{copy.next}</span>
        <strong>{next.title[lang]}</strong>
      </Link>
      {enlarged && <PhotoLightbox photos={enlarged.photos} initialIndex={enlarged.index} language={lang} onClose={() => setEnlarged(null)} />}
    </PhotosShell>
  );
}
