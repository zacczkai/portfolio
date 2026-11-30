"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

type Phase = "idle" | "closing" | "opening";

/** Keep in sync with the durations in globals.css. */
const CLOSE_MS = 560;
const OPEN_MS = 950;
const HOLD_MS = 110;
const PHOTO_WAIT_MS = 900;
const NAVIGATION_LIMIT_MS = 8000;
const BLADES = [0, 1, 2, 3, 4, 5, 6, 7];

const ShutterContext = createContext<((href: string) => void) | null>(null);

const wait = (ms: number) => new Promise<void>((resolve) => { window.setTimeout(resolve, ms); });

/** Resolves when the photos already on screen can be painted, so the shutter never opens on empty frames. */
function photosReady() {
  const photos = [...document.querySelectorAll<HTMLImageElement>(".fotos-card img, .fotos-sheet img[loading='eager']")];
  return Promise.race([Promise.allSettled(photos.map((photo) => photo.decode())), wait(PHOTO_WAIT_MS)]);
}

export function ShutterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const closed = useRef<Promise<void>>(Promise.resolve());

  const open = useCallback(() => {
    target.current = null;
    setPhase((current) => (current === "closing" ? "opening" : current));
  }, []);

  const go = useCallback((href: string) => {
    if (target.current) return;
    target.current = href;
    setPhase("closing");
    closed.current = wait(CLOSE_MS + HOLD_MS);
    void closed.current.then(() => router.push(href));
  }, [router]);

  useEffect(() => {
    if (!target.current) return;
    let cancelled = false;
    void closed.current
      .then(photosReady)
      .then(() => { if (!cancelled) open(); });
    return () => { cancelled = true; };
  }, [open, pathname]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-shutter", phase === "closing");
    if (phase === "idle") return;
    const timer = phase === "closing"
      ? window.setTimeout(open, NAVIGATION_LIMIT_MS)
      : window.setTimeout(() => setPhase("idle"), OPEN_MS);
    return () => window.clearTimeout(timer);
  }, [open, phase]);

  return (
    <ShutterContext.Provider value={go}>
      {children}
      {phase !== "idle" && (
        <div className="shutter" data-phase={phase} aria-hidden="true">
          <svg viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="shutter-blade" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#050505" />
                <stop offset="0.62" stopColor="#141414" />
                <stop offset="1" stopColor="#2b2b2b" />
              </linearGradient>
            </defs>
            <g className="shutter-iris">
              {BLADES.map((blade) => (
                // Eight 45° wedges: apart they leave an octagon, together they tile the screen.
                <g key={blade} transform={`rotate(${blade * 45})`}>
                  <path className="shutter-blade" d="M0 0 L-99.4 240 L99.4 240 Z" fill="url(#shutter-blade)" />
                </g>
              ))}
            </g>
          </svg>
        </div>
      )}
    </ShutterContext.Provider>
  );
}

type ShutterLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string };

/** Link between the portfolio and the photos. With reduced motion it is a plain link. */
export function ShutterLink({ href, ...props }: ShutterLinkProps) {
  const go = useContext(ShutterContext);
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        if (!go || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        event.preventDefault();
        go(href);
      }}
    />
  );
}
