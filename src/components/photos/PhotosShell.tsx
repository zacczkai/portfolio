"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ShutterLink } from "@/components/photos/Shutter";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import type { PhotoMode } from "@/hooks/usePhotoMode";
import { localizePath } from "@/lib/routes";

interface PhotosShellProps {
  mode: PhotoMode;
  canSwitch: boolean;
  onModeChange: (mode: PhotoMode) => void;
  /** Present on shoot pages: link back to the list of shoots. */
  backHref?: string;
  children: ReactNode;
}

export default function PhotosShell({ mode, canSwitch, onModeChange, backHref, children }: PhotosShellProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].photos;
  const modes: readonly { id: PhotoMode; label: string }[] = [
    { id: "sequence", label: copy.sequence },
    { id: "contact", label: copy.contactSheet },
  ];

  return (
    <main id="conteudo" tabIndex={-1} className="fotos outline-none">
      <header className="fotos-header">
        {backHref ? (
          <Link href={backHref} className="fotos-back">
            <ArrowLeft aria-hidden="true" />
            <span>{copy.allPhotos}</span>
          </Link>
        ) : (
          <ShutterLink href={localizePath(lang, "/")} className="fotos-back fotos-profile">
            <span>{copy.backToSite}</span>
          </ShutterLink>
        )}
        {canSwitch && (
          <div className="fotos-modes" role="group" aria-label={copy.view}>
            {modes.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => mode !== id && onModeChange(id)}>{label}</button>
            ))}
          </div>
        )}
        <LanguageToggle tone="light" />
      </header>
      {children}
      <footer className="fotos-footer">
        <Link href={localizePath(lang, "/")}>Enzo Guerreiro</Link>
        <Link href={localizePath(lang, "/#contato")}>{copy.contact}</Link>
      </footer>
    </main>
  );
}
