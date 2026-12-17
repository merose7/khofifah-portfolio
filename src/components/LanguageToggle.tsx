"use client";
import { setLanguage, useLanguage, useT } from "@/lib/language";

const options = [
  { lang: "en", code: "EN", name: "English" },
  { lang: "id", code: "ID", name: "Bahasa Indonesia" },
] as const;

export function LanguageToggle() {
  const current = useLanguage();
  const t = useT();
  return (
    <div className="lang" role="group" aria-label={t("Site language")} data-testid="language-toggle">
      {options.map((o) => (
        <button type="button" key={o.lang} lang={o.lang} aria-pressed={current === o.lang} aria-label={`${o.code}, ${o.name}`} title={o.name} onClick={() => setLanguage(o.lang)}>{o.code}</button>
      ))}
    </div>
  );
}
