"use client";

import { useSyncExternalStore } from "react";
import LanguageLink from "@/components/LanguageLink";
import { useLanguage } from "@/context/LanguageContext";
import { saveLanguageChoice, useLanguageChoice } from "@/hooks/useLanguageChoice";

const BUTTON = "inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center border border-white/40 px-4 text-base font-semibold transition-colors hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

const isPastFirstScreen = () => window.scrollY > window.innerHeight * 0.6;

const noSubscription = () => () => {};
const browserPrefersPortuguese = () => (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase().startsWith("pt");

/**
 * First visit only, and only on the first screen, so it does not cover the work. It never blocks the page: the choice can wait.
 * Whoever opens an English address, or reads the web in Portuguese, has already chosen.
 * It sits under the navbar, away from the hero buttons at the bottom of a phone screen.
 */
export default function LanguagePrompt() {
  const { lang } = useLanguage();
  const choice = useLanguageChoice();
  const isHidden = useSyncExternalStore(subscribeToScroll, isPastFirstScreen, () => true);
  const readsPortuguese = useSyncExternalStore(noSubscription, browserPrefersPortuguese, () => true);
  if (lang === "en" || choice !== null || isHidden || readsPortuguese) return null;

  return (
    <aside aria-label="Idioma / Language" className="language-prompt fixed inset-x-4 top-[4.5rem] z-30 lg:top-24 border border-white/25 bg-black p-4 text-white sm:left-auto sm:w-80">
      <p className="text-base leading-snug">
        <span lang="pt">Em que idioma você quer ver o site?</span>
        <span lang="en" className="mt-0.5 block text-white/70">Which language do you prefer?</span>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" lang="pt" onClick={() => saveLanguageChoice("pt")} className={BUTTON}>Português</button>
        <LanguageLink language="en" className={BUTTON}>English</LanguageLink>
      </div>
    </aside>
  );
}
