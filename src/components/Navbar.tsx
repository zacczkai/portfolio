"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ShutterLink } from "@/components/photos/Shutter";
import LanguageToggle from "@/components/LanguageToggle";
import { uiCopy } from "@/data/ui-copy";
import { useLanguage } from "@/context/LanguageContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { localizePath, stripLanguage } from "@/lib/routes";

const SECTION_IDS = ["institucional", "pessoal", "sobre", "fotos", "contato"];
const READING_LINE = 0.4;

/** Playhead position in clips: 0 is the start of the first section, 1 the start of the second, and so on. */
function getPlayheadPosition() {
  const isAtEnd = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
  if (isAtEnd) return SECTION_IDS.length;
  const line = window.innerHeight * READING_LINE;
  return SECTION_IDS.reduce((position, id, index) => {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    if (!rect || rect.top > line) return position;
    return index + Math.min(1, (line - rect.top) / rect.height);
  }, 0);
}

export default function Navbar() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const copy = uiCopy[lang].nav;
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [activeSection, setActiveSection] = useState("");
  const [isOverLight, setIsOverLight] = useState(stripLanguage(pathname) === "/");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isPastHeroName, setIsPastHeroName] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 260, damping: 42 });
  const position = reduceMotion ? target : spring;
  const playheadX = useTransform(position, (value) => `${(value / SECTION_IDS.length) * 100}%`);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isHome = stripLanguage(pathname) === "/";
  const isLight = isHome && isOverLight;
  // the reel needs the whole phone screen while it plays
  const hideOnPhone = isHome && activeSection === "pessoal" && isScrollingDown && !isDrawerOpen;

  const readSections = useCallback(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const sectionAt = (y: number) =>
      sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= y && bottom > y;
      });
    const next = getPlayheadPosition();
    setIsOverLight(sectionAt(32)?.dataset.tone === "light");
    setActiveSection(next === SECTION_IDS.length ? "contato" : sectionAt(window.innerHeight * READING_LINE)?.id ?? "");
    setIsPastHeroName((document.querySelector(".hero-name")?.getBoundingClientRect().bottom ?? 0) < 72);
    target.set(next);
  }, [target]);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? current;
    if (Math.abs(current - previous) > 2) setIsScrollingDown(current > previous);
    setIsCompact(current > 24);
    if (isHome) readSections();
  });

  const links = useMemo<{ id: string; label: string; href?: string }[]>(
    () => [
      { id: "institucional", label: copy.institutional },
      { id: "pessoal", label: copy.personal },
      { id: "sobre", label: copy.about },
      { id: "fotos", label: copy.photos, href: localizePath(lang, "/fotos") },
      { id: "contato", label: copy.contact },
    ],
    [copy, lang],
  );

  useEffect(() => {
    if (!isHome) return;
    const frame = requestAnimationFrame(readSections);
    window.addEventListener("resize", readSections);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", readSections);
    };
  }, [isHome, readSections]);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1120px)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeDrawer();
    };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [closeDrawer]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
      if (event.key !== "Tab") return;
      const focusable = document.querySelectorAll<HTMLElement>("#mobile-menu button, #mobile-menu a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [closeDrawer, isDrawerOpen]);

  const hrefFor = ({ id, href }: { id: string; href?: string }) => href ?? (isHome ? `#${id}` : localizePath(lang, `/#${id}`));

  const hasPlayhead = isHome && SECTION_IDS.includes(activeSection);
  const showName = !isHome || isPastHeroName;
  const clipClass = (id: string) => `nav-clip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current ${isHome && activeSection === id ? "is-active" : ""}`;
  const drawerLinkClass = "type-display flex min-h-20 items-center text-4xl text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade";

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        aria-label={copy.menu}
        className={`nav-bar fixed inset-x-0 top-0 z-50 ${isLight ? "text-black" : "text-white"} ${hideOnPhone ? "max-lg:-translate-y-full" : ""}`}
        data-over={isLight ? "light" : "dark"}
      >
        <span className="nav-curtain" aria-hidden="true" />
        <div className={`relative flex items-center justify-between gap-8 px-5 transition-[height] duration-300 sm:px-8 lg:px-12 xl:px-16 ${isCompact ? "h-14" : "h-16 lg:h-20"}`}>
          <Link href={localizePath(lang, "/")} aria-label="Enzo Guerreiro" data-show={showName ? "name" : "role"} className="nav-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
            <span className="nav-brand-role" aria-hidden="true">{copy.role}</span>
            <span className="nav-brand-name" aria-hidden="true">Enzo Guerreiro</span>
          </Link>
          <div className="hidden h-full items-center gap-8 min-[1120px]:flex">
            <div className="relative h-full">
              <ul className="nav-track">
                {links.map((link, index) => (
                  <li key={link.id}>
                    {link.href ? (
                      <ShutterLink href={link.href} className={`${clipClass(link.id)} gap-1`}>
                        {link.label}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </ShutterLink>
                    ) : (
                      <a
                        href={hrefFor(link)}
                        aria-current={isHome && activeSection === link.id ? "page" : undefined}
                        className={clipClass(link.id)}
                      >
                        {link.label}
                      </a>
                    )}
                    {isHome && <ClipProgress index={index} position={position} />}
                  </li>
                ))}
              </ul>
              {isHome && <Playhead x={playheadX} isVisible={hasPlayhead} />}
            </div>
            <LanguageToggle tone={isLight ? "light" : "dark"} />
          </div>
          <div className="flex items-center gap-2 min-[1120px]:hidden">
            <LanguageToggle tone={isLight ? "light" : "dark"} />
            <button
              type="button"
              aria-label={isDrawerOpen ? copy.close : copy.open}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsDrawerOpen((open) => !open)}
              className={`inline-flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${isLight ? "text-black" : "text-white"}`}
            >
              {isDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {isHome ? (
          <div className="nav-rail" aria-hidden="true">
            {SECTION_IDS.map((id, index) => <span key={id} className="nav-rail-clip"><ClipProgress index={index} position={position} /></span>)}
            <Playhead x={playheadX} isVisible={hasPlayhead} />
          </div>
        ) : (
          <motion.span className="nav-page-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
        )}
      </motion.nav>

      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.button
              type="button"
              aria-label={copy.close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-40 bg-black/70 min-[1120px]:hidden"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={copy.menu}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(25rem,92vw)] flex-col bg-sala px-6 pb-8 pt-5 min-[1120px]:hidden"
            >
              <div className="flex h-12 items-center justify-between border-b border-white/10 pb-5">
                <span className="text-sm text-penumbra">{copy.menu}</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={copy.close}
                  onClick={closeDrawer}
                  className="inline-flex h-11 w-11 items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex flex-1 flex-col justify-center">
                {links.map((link, index) => (
                  <motion.li key={link.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.06 }} className="border-b border-white/10">
                    {link.href ? (
                      <ShutterLink href={link.href} onClick={closeDrawer} className={`${drawerLinkClass} gap-2`}>
                        {link.label}<ArrowUpRight className="h-6 w-6" aria-hidden="true" />
                      </ShutterLink>
                    ) : (
                      <a href={hrefFor(link)} onClick={closeDrawer} className={drawerLinkClass}>{link.label}</a>
                    )}
                  </motion.li>
                ))}
              </ul>
              <p className="text-sm text-penumbra">Enzo Guerreiro © {new Date().getFullYear()}</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function ClipProgress({ index, position }: { index: number; position: MotionValue<number> }) {
  const scaleX = useTransform(position, [index, index + 1], [0, 1]);
  return <motion.span className="nav-clip-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Playhead({ x, isVisible }: { x: MotionValue<string>; isVisible: boolean }) {
  return (
    <motion.span className="nav-playhead" style={{ x }} data-visible={isVisible || undefined} aria-hidden="true">
      <span />
    </motion.span>
  );
}
