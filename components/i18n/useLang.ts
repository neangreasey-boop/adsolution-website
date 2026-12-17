"use client";

import { useSyncExternalStore } from "react";
import { LANG_EVENT, LANG_STORAGE_KEY, applyLang, currentLang, type Lang } from "@/lib/i18n";

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    // Keep other open tabs in sync
    if (e.key === LANG_STORAGE_KEY && (e.newValue === "en" || e.newValue === "km")) {
      if (e.newValue !== currentLang()) applyLang(e.newValue);
    }
  };
  window.addEventListener(LANG_EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(LANG_EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Active language, for things CSS can't switch (placeholders, aria-labels). */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, currentLang, () => "en");
}

/** Pick the string for the active language. */
export function useT() {
  const lang = useLang();
  return (en: string, km?: string) => (lang === "km" && km ? km : en);
}
