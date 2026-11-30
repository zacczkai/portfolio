"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Photo } from "@/data/photos";
import type { Language } from "@/data/projects";
import { cloudinaryPhotoLoader } from "@/lib/cloudinary";

export interface ContactSection {
  key: string;
  title: ReactNode;
  count: string;
  photos: readonly Photo[];
  coverId?: string;
  href?: string;
  linkLabel?: string;
}

interface ContactSheetProps {
  sections: readonly ContactSection[];
  language: Language;
  enlargeLabel: string;
  headingLevel: 1 | 2;
  onOpen: (photos: readonly Photo[], index: number) => void;
}

export default function ContactSheet({ sections, language, enlargeLabel, headingLevel, onOpen }: ContactSheetProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <div className="fotos-contact">
      {sections.map((section, sectionIndex) => (
        <section key={section.key} aria-labelledby={`contato-${section.key}`}>
          <header>
            <Heading id={`contato-${section.key}`}>{section.title}</Heading>
            <p>{section.count}</p>
            {section.href && <Link href={section.href}>{section.linkLabel}</Link>}
          </header>
          <ol className="fotos-sheet">
            {section.photos.map((photo, index) => (
              <li
                key={photo.id}
                className="fotos-frame"
                style={{ "--ratio": photo.width / photo.height } as CSSProperties}
              >
                <button type="button" aria-label={`${enlargeLabel}: ${photo.alt[language]}`} onClick={() => onOpen(section.photos, index)}>
                  <Image
                    loader={cloudinaryPhotoLoader}
                    src={photo.src}
                    alt={photo.alt[language]}
                    fill
                    loading={sectionIndex === 0 && index < 6 ? "eager" : "lazy"}
                    sizes={photo.width > photo.height ? "(max-width: 639px) 48vw, 400px" : "(max-width: 639px) 24vw, 200px"}
                  />
                </button>
                {photo.id === section.coverId && <PencilMark />}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

/** The photographer's grease pencil: marks the frame chosen as the cover of each shoot. */
function PencilMark() {
  return (
    <svg className="fotos-pencil" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 7 C28 2 70 5 97 3 C99 32 95 66 98 95 C66 99 31 94 3 98 C1 70 5 34 2 4 C10 3 17 5 24 6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
