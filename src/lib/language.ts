"use client";
import { useSyncExternalStore } from "react";
import { ui } from "@/content/i18n/ui";
import { translator, type Lang, type Translate } from "./i18n";

const KEY = "language";
const isLang = (v: string | null): v is Lang => v === "en" || v === "id";

/** <html lang> is the single source of truth, like data-theme is for the theme. */
const read = (): Lang => (document.documentElement.lang === "id" ? "id" : "en");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["lang"] });
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY && isLang(e.newValue)) document.documentElement.lang = e.newValue;
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

/** The static HTML is English, so the first render is English too. */
export const useLanguage = () => useSyncExternalStore<Lang>(subscribe, read, () => "en");

export function setLanguage(lang: Lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage can be blocked; the language still applies to this page view.
  }
}

const translators: Record<Lang, Translate> = { en: translator("en", ui), id: translator("id", ui) };
/** Translates the fixed text of client components. Page content arrives translated. */
export const useT = () => translators[useLanguage()];
