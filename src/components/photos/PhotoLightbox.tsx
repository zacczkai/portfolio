"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import PhotoZoom, { type ZoomTarget } from "@/components/photos/PhotoZoom";
import type { Photo } from "@/data/photos";
import type { Language } from "@/data/projects";
import { uiCopy } from "@/data/ui-copy";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { CLOUDINARY_PHOTO_ZOOM_SIZE, cloudinaryPhotoLoader } from "@/lib/cloudinary";

interface PhotoLightboxProps {
  photos: readonly Photo[];
  initialIndex: number;
  language: Language;
  onClose: () => void;
}

const SWIPE_DISTANCE = 48;
const CLICK_TOLERANCE = 8;
const MIN_ZOOM = 1.5;
const MAX_ZOOM = 3.5;

export default function PhotoLightbox({ photos, initialIndex, language, onClose }: PhotoLightboxProps) {
  const copy = uiCopy[language].photos;
  const isTouch = useMediaQuery("(pointer: coarse)");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState<ZoomTarget | null>(null);
  const [isZoomLoading, setIsZoomLoading] = useState(false);
  const photo = photos[index];
  const hasMany = photos.length > 1;
  const move = (offset: number) => setIndex((current) => (current + offset + photos.length) % photos.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.documentElement.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      dialog.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  /** Opens the zoom on real photo pixels, keeping the given screen point in place. */
  const zoomAt = (point?: { x: number; y: number }) => {
    const stage = stageRef.current;
    const image = stage?.querySelector<HTMLImageElement>("img[data-current]");
    if (!stage || !image?.naturalWidth) return;
    const box = stage.getBoundingClientRect();
    const fit = Math.min(box.width / photo.width, box.height / photo.height);
    const width = photo.width * fit;
    const height = photo.height * fit;
    const left = box.left + (box.width - width) / 2;
    const top = box.top + (box.height - height) / 2;
    const clientX = point?.x ?? left + width / 2;
    const clientY = point?.y ?? top + height / 2;
    const photoX = (clientX - left) / width;
    const photoY = (clientY - top) / height;
    if (photoX < 0 || photoX > 1 || photoY < 0 || photoY > 1) return;
    const longest = Math.max(photo.width, photo.height);
    const sharpWidth = photo.width * Math.min(1, CLOUDINARY_PHOTO_ZOOM_SIZE / longest) / window.devicePixelRatio;
    const zoomedWidth = width * Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, sharpWidth / width));
    setIsZoomLoading(true);
    setZoom({ previewSrc: image.currentSrc, width: zoomedWidth, photoX, photoY, clientX, clientY });
  };

  const exitZoom = () => {
    setZoom(null);
    setIsZoomLoading(false);
    zoomButtonRef.current?.focus({ preventScroll: true });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (zoom) {
      if (event.key === "Escape") {
        event.preventDefault();
        exitZoom();
      }
      return;
    }
    if (!hasMany) return;
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    swiped.current = Math.abs(distance) > CLICK_TOLERANCE;
    if (hasMany && Math.abs(distance) > SWIPE_DISTANCE) move(distance > 0 ? -1 : 1);
  };

  const handleStageClick = (event: MouseEvent) => {
    if (!swiped.current) zoomAt({ x: event.clientX, y: event.clientY });
  };

  const hint = isTouch ? copy.zoomHintTouch : copy.zoomHintClick;
  const status = !zoom ? hint : isZoomLoading ? copy.zoomLoading : copy.zoomReady;
  const around = [...new Set([index, (index + 1) % photos.length, (index - 1 + photos.length) % photos.length])];

  return (
    <dialog
      ref={dialogRef}
      className="fotos-lightbox"
      aria-label={photo.alt[language]}
      onCancel={(event) => {
        event.preventDefault();
        if (zoom) exitZoom();
        else onClose();
      }}
      onClose={(event) => {
        // Browsers may close the dialog on a repeated Escape without asking first.
        if (!event.currentTarget.open) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        className="fotos-lightbox-stage"
        onClick={handleStageClick}
        onPointerDown={(event) => { swipeStart.current = event.clientX; }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { swipeStart.current = null; }}
      >
        {around.map((photoIndex) => {
          const isCurrent = photoIndex === index;
          return (
            <Image
              key={photos[photoIndex].id}
              loader={cloudinaryPhotoLoader}
              src={photos[photoIndex].src}
              alt={isCurrent ? photos[photoIndex].alt[language] : ""}
              aria-hidden={!isCurrent}
              data-current={isCurrent || undefined}
              fill
              loading="eager"
              fetchPriority={isCurrent ? "high" : "low"}
              sizes={`min(100vw, ${Math.round(100 * photos[photoIndex].width / photos[photoIndex].height)}vh)`}
              draggable={false}
            />
          );
        })}
      </div>
      {zoom && (
        <PhotoZoom
          key={photo.id}
          photo={photo}
          target={zoom}
          alt={photo.alt[language]}
          onLoaded={() => setIsZoomLoading(false)}
          onExit={exitZoom}
        />
      )}
      <p className="fotos-lightbox-count" aria-live="polite">
        <span className="sr-only">{photo.alt[language]}</span>
        <span>{status}</span>
        <span>{index + 1} {copy.of} {photos.length}</span>
      </p>
      <button
        ref={zoomButtonRef}
        type="button"
        className="fotos-lightbox-zoom"
        aria-label={zoom ? copy.zoomOut : copy.zoomIn}
        title={zoom ? copy.zoomOut : copy.zoomIn}
        onClick={() => (zoom ? exitZoom() : zoomAt())}
      >
        {zoom ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
      </button>
      <button type="button" className="fotos-lightbox-close" aria-label={copy.close} onClick={onClose}><X aria-hidden="true" /></button>
      {hasMany && !zoom && (
        <>
          <button type="button" className="fotos-lightbox-previous" aria-label={copy.previousPhoto} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" className="fotos-lightbox-next" aria-label={copy.nextPhoto} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
        </>
      )}
    </dialog>
  );
}
