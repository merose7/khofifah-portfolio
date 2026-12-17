"use client";
import { useLayoutEffect } from "react";
import { useLanguage } from "@/lib/language";
import type { Lang } from "@/lib/i18n";

/** Sets the tab title and shows the page once its text is in the chosen language. */
export function useLocalizedPage(titles: Record<Lang, string>) {
  const lang = useLanguage();
  const title = titles[lang];
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (lang === root.lang) root.removeAttribute("data-lang-pending");
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    // After a navigation, Next.js may add the English <title> later than this effect runs.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, title]);
  return lang;
}

/**
 * Shows one of two server-rendered versions of the same page. Both have the same
 * component structure, so React keeps filters, search text and open sections.
 */
export function LangSwitch({ titles, en, id }: { titles: Record<Lang, string>; en: React.ReactNode; id: React.ReactNode }) {
  return useLocalizedPage(titles) === "id" ? id : en;
}
