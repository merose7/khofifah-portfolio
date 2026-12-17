import type { Translate } from "./i18n";

type Card = { slug: string; title: string; origin: string; categories: string[]; summary: string; skills: string[]; tools: string[] };
/** `search` holds the English text of a translated card, so both languages can be searched. */
export type CardData = Card & { search: string };

/**
 * Keeps only what the cards need, so the browser does not download every case study.
 * Origin and categories stay in English because the filters use them as keys.
 */
export function toCard({ slug, title, origin, categories, summary, skills, tools }: Card, t: Translate): CardData {
  const text = [title, summary, origin, ...categories, ...skills, ...tools].join(" ");
  return { slug, title: t(title), origin, categories, summary: t(summary), skills: skills.map(t), tools: tools.map(t), search: t(title) === title ? "" : text };
}
