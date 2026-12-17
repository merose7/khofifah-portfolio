/**
 * Translation core. English text is the key, and the Indonesian text comes from
 * the dictionaries in src/content/i18n/. No imports, so browser code, server
 * code and the Node scripts can all use it.
 */
export type Lang = "en" | "id";
export type Dictionary = Record<string, string>;
export type Translate = (text: string) => string;

type Template = { key: string; values: string[] };
const templates = new Map<string, Template>();

const register = (text: string, template: Template) => {
  templates.set(text, template);
  return text;
};

/**
 * Template tag for text with values. It returns the normal English string and
 * remembers its parts, so m`${3} of ${8} shown` is translated with the key
 * "{0} of {1} shown" whatever the numbers are.
 */
export function m(parts: TemplateStringsArray, ...values: (string | number)[]): string {
  const texts = values.map(String);
  return register(String.raw({ raw: parts }, ...texts), { key: String.raw({ raw: parts }, ...texts.map((_, i) => `{${i}}`)), values: texts });
}

/** Joins steps as "1. First 2. Second" and keeps each one translatable. */
export const numbered = (steps: string[]): string =>
  register(steps.map((s, i) => `${i + 1}. ${s}`).join(" "), { key: steps.map((_, i) => `${i + 1}. {${i}}`).join(" "), values: steps });

const MONTHS: Dictionary = { January: "Januari", February: "Februari", March: "Maret", April: "April", May: "Mei", June: "Juni", July: "Juli", August: "Agustus", September: "September", October: "Oktober", November: "November", December: "Desember" };
const DATE = /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/;

/** Values that are the same in both languages: numbers, IDs, addresses, code and file names. */
const isNeutral = (s: string) => !/[a-z]{2}/i.test(s) || /^([A-Z]+-[\dA-Z-]+(, )?)+$/.test(s) || /^(`[^`]+`|[\w.+-]+@[\w.-]+|\/?[\w./?=-]+\.[a-z]{2,4}|\/[\w/-]+)$/.test(s);

const warned = new Set<string>();

/** Creates the function that turns English text into the chosen language. */
export function translator(lang: Lang, dictionary: Dictionary): Translate {
  if (lang === "en") return (text) => text;
  // Values inside a message can be user data, so a missing text is not reported for them.
  const find = (text: string, isValue: boolean): string => {
    if (Object.hasOwn(dictionary, text)) return dictionary[text];
    const template = templates.get(text);
    if (template) {
      // A key without words, such as "{0}: {1}", needs no entry of its own.
      const target = dictionary[template.key] ?? (/[a-z]{2}/i.test(template.key) ? undefined : template.key);
      if (target !== undefined) return target.replace(/\{(\d+)\}/g, (_, i) => find(template.values[+i], true));
    }
    const date = text.match(DATE);
    if (date && MONTHS[date[2]]) return `${date[1]} ${MONTHS[date[2]]} ${date[3]}`;
    const key = template?.key ?? text;
    if (!isValue && !isNeutral(text) && !warned.has(key)) {
      warned.add(key);
      console.warn(`[i18n] No Indonesian text for ${JSON.stringify(key)}`);
    }
    return text;
  };
  return (text) => find(text, false);
}
