"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { Photo } from "@/data/photos";
import { getCloudinaryPhotoZoomUrl } from "@/lib/cloudinary";

/** Where the zoom starts: the point of the photo to keep under the pointer. */
export interface ZoomTarget {
  /** Already loaded rendition, shown while the high definition one arrives. */
  previewSrc: string;
  width: number;
  /** Point inside the photo, from 0 to 1. */
  photoX: number;
  photoY: number;
  /** Same point on screen, in CSS pixels. */
  clientX: number;
  clientY: number;
}

interface PhotoZoomProps {
  photo: Photo;
  target: ZoomTarget;
  alt: string;
  onLoaded: () => void;
  onExit: () => void;
}

const DRAG_DISTANCE = 6;
const KEY_STEP = 120;

export default function PhotoZoom({ photo, target, alt, onLoaded, onExit }: PhotoZoomProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const hasDragged = useRef(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const height = target.width * (photo.height / photo.width);
  const url = getCloudinaryPhotoZoomUrl(photo.src);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const print = scroller?.firstElementChild;
    if (!scroller || !print) return;
    const box = print.getBoundingClientRect();
    scroller.scrollLeft += box.left + box.width * target.photoX - target.clientX;
    scroller.scrollTop += box.top + box.height * target.photoY - target.clientY;
    scroller.focus({ preventScroll: true });
  }, [target]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    hasDragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const { scrollLeft, scrollTop } = event.currentTarget;
    drag.current = { x: event.clientX, y: event.clientY, left: scrollLeft, top: scrollTop };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const x = event.clientX - drag.current.x;
    const y = event.clientY - drag.current.y;
    if (Math.hypot(x, y) > DRAG_DISTANCE) hasDragged.current = true;
    event.currentTarget.scrollTo(drag.current.left - x, drag.current.top - y);
  };

  const handleClick = (event: MouseEvent) => {
    event.stopPropagation();
    if (!hasDragged.current) onExit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    event.currentTarget.scrollBy(step[0], step[1]);
  };

  return (
    <div
      ref={scrollerRef}
      className="fotos-zoom"
      tabIndex={0}
      role="group"
      aria-label={alt}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div className="fotos-zoom-print" style={{ width: target.width, height }}>
        <Image src={target.previewSrc} alt={alt} fill unoptimized loading="eager" draggable={false} />
        <Image
          src={url}
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          draggable={false}
          data-loaded={isLoaded || undefined}
          onLoad={() => {
            setIsLoaded(true);
            onLoaded();
          }}
          onError={onLoaded}
        />
      </div>
    </div>
  );
}
