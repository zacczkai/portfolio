"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-previews-paused";
const listeners = new Set<() => void>();
let paused: boolean | undefined;

function getPaused() {
  if (paused !== undefined) return paused;
  try {
    paused = window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    paused = false;
  }
  return paused;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

export function setPreviewsPaused(value: boolean) {
  paused = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Storage can be blocked. The choice still holds until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** One switch for every looping preview on the site, so moving images can always be stopped (WCAG 2.2.2). */
export function usePreviewPause() {
  return useSyncExternalStore(subscribe, getPaused, () => false);
}
