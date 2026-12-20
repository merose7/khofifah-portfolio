/**
 * Contributions outside paid work: knowledge sharing, mentoring, community or social
 * activities and open-source contributions. Add an entry only for something that really
 * happened and can be confirmed, ideally with a link. While the list is empty, the
 * Giving Back page says that nothing has been added yet and shows no examples.
 */
export const givingBackKinds = ["Knowledge sharing", "Mentoring", "Community and social activities", "Open-source contributions"] as const;
export type GivingBackKind = (typeof givingBackKinds)[number];

export type GivingBack = {
  kind: GivingBackKind;
  title: string;
  /** Organisation or community, if any. */
  org?: string;
  /** For example "2025" or "March 2026". */
  period: string;
  text: string;
  link?: { href: string; label: string };
};

export const givingBack: GivingBack[] = [];
