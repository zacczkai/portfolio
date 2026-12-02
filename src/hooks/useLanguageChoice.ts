"use client";

import { useSyncExternalStore } from "react";
import type { Language } from "@/data/projects";

const STORAGE_KEY = "portfolio-language";

/** null: the visitor has not chosen yet. undefined: not known yet (server and hydration). */
type LanguageChoice = Language | null | undefined;

const listeners = new Set<() => void>();
let choice: LanguageChoice;

function getChoice(): LanguageChoice {
  if (choice !== undefined) return choice;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    choice = stored === "pt" || stored === "en" ? stored : null;
  } catch {
    choice = null;
  }
  return choice;
}

function getServerChoice(): LanguageChoice {
  return undefined;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

export function saveLanguageChoice(language: Language) {
  choice = language;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be blocked. The choice still holds until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** Only hides the language prompt. It never redirects anyone. */
export function useLanguageChoice() {
  return useSyncExternalStore(subscribe, getChoice, getServerChoice);
}
