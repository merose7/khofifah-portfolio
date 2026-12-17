import { dictionary } from "@/content/i18n";
import { site } from "@/content/site";
import { translator, type Translate } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";

const en = translator("en", dictionary);
const id = translator("id", dictionary);

/** Renders a page in both languages. `title` is the same text as in the page metadata. */
export function Localized({ title, page }: { title: string; page: (t: Translate) => React.ReactNode }) {
  const full = (t: Translate) => (title.includes(site.name) ? t(title) : `${t(title)} | ${site.name}`);
  return <LangSwitch titles={{ en: full(en), id: full(id) }} en={page(en)} id={page(id)} />;
}
