"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ShutterLink } from "@/components/photos/Shutter";
import LanguageToggle from "@/components/LanguageToggle";
import { uiCopy } from "@/data/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const copy = uiCopy[lang].nav;
  const [activeSection, setActiveSection] = useState("");
  const [isOverLight, setIsOverLight] = useState(pathname === "/");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const { scrollY } = useScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isHome = pathname === "/";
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
    setIsOverLight(sectionAt(32)?.dataset.tone === "light");
    setActiveSection(sectionAt(window.innerHeight * 0.4)?.id ?? "");
  }, []);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? current;
    if (Math.abs(current - previous) > 2) setIsScrollingDown(current > previous);
    if (isHome) readSections();
  });

  const links = useMemo<{ id: string; label: string; href?: string }[]>(
    () => [
      { id: "institucional", label: copy.institutional },
      { id: "pessoal", label: copy.personal },
      { id: "sobre", label: copy.about },
      { id: "fotos", label: copy.photos, href: "/fotos" },
      { id: "contato", label: copy.contact },
    ],
    [copy],
  );

  useEffect(() => {
    if (!isHome) return;
    const frame = requestAnimationFrame(readSections);
    return () => cancelAnimationFrame(frame);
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

  const hrefFor = ({ id, href }: { id: string; href?: string }) => href ?? (isHome ? `#${id}` : `/#${id}`);

  const idleLink = isLight ? "border-transparent text-black/70 hover:text-black" : "border-transparent text-projetor/75 hover:text-white";
  const activeLink = isLight ? "border-black text-black" : "border-projetor text-white";
  const sectionLinkClass = (id: string) => `inline-flex min-h-11 items-center border-b text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade ${isHome && activeSection === id ? activeLink : idleLink}`;
  const drawerLinkClass = "type-display flex min-h-20 items-center text-4xl text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade";

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        aria-label={copy.menu}
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-300 ${isLight ? "bg-folha" : "bg-sala"} focus-within:translate-y-0 ${hideOnPhone ? "max-lg:-translate-y-full" : ""}`}
      >
        <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link href="/" className={`text-base font-semibold uppercase tracking-[-0.02em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade ${isLight ? "text-black" : "text-white"}`}>
            Enzo Guerreiro
          </Link>
          <div className="hidden items-center gap-8 min-[1120px]:flex">
            <ul className="flex items-center gap-6 xl:gap-8">
              {links.map((link) => (
                <li key={link.id}>
                  {link.href ? (
                    <ShutterLink href={link.href} className={sectionLinkClass(link.id)}>{link.label}</ShutterLink>
                  ) : (
                    <a
                      href={hrefFor(link)}
                      aria-current={isHome && activeSection === link.id ? "page" : undefined}
                      className={sectionLinkClass(link.id)}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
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
              className={`inline-flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade ${isLight ? "text-black" : "text-white"}`}
            >
              {isDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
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
                      <ShutterLink href={link.href} onClick={closeDrawer} className={drawerLinkClass}>{link.label}</ShutterLink>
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
