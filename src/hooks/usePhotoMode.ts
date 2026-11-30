"use client";

import { useSyncExternalStore } from "react";
import { useStaticMedia } from "@/hooks/useStaticMedia";

export type PhotoMode = "sequence" | "contact";

const MODE_EVENT = "photomodechange";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(MODE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(MODE_EVENT, onStoreChange);
  };
}

function getSnapshot(): PhotoMode {
  return new URLSearchParams(window.location.search).get("ver") === "contato" ? "contact" : "sequence";
}

function getServerSnapshot(): PhotoMode {
  return "sequence";
}

function setMode(mode: PhotoMode) {
  const url = mode === "contact" ? `${window.location.pathname}?ver=contato` : window.location.pathname;
  window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(MODE_EVENT));
  window.scrollTo({ top: 0, behavior: "instant" });
}

/** The view lives in the URL. Reduced motion and data saver always get the contact sheet. */
export function usePhotoMode() {
  const requested = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isStatic = useStaticMedia();
  return { mode: isStatic ? "contact" as const : requested, canSwitch: !isStatic, setMode };
}
