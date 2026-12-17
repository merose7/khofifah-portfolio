export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { note: string }
  | { code: string }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { diagram: string }
  | { img: string; alt: string; caption: string };

/** Text fields accept `code`, **bold** and [links](/path). */
export type Doc = {
  slug: string;
  section: "technical-writing" | "qa-testing";
  docNo: string;
  kind: string;
  title: string;
  version: string;
  date: string;
  purpose: string;
  audience: string;
  structure: string;
  blocks: Block[];
};

export const DOC_DATE = "17 December 2026";
