"use client";

import { useSyncExternalStore } from "react";
import { LANG_EVENT, currentLang, type Lang } from "./lang";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(LANG_EVENT, onChange);
  return () => window.removeEventListener(LANG_EVENT, onChange);
}

/** Aktuelle Sprache in Client-Komponenten, folgt dem Umschalter. Auf dem Server: Englisch. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, currentLang, () => "en");
}
