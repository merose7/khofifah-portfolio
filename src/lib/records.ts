import type { RegistrationRecord } from "../content/records.ts";
import { m } from "./i18n.ts";

export type Field = keyof RegistrationRecord;
export const FIELDS: { key: Field; label: string }[] = [
  { key: "id", label: "Record ID" },
  { key: "name", label: "Full name" },
  { key: "email", label: "Email" },
  { key: "city", label: "City" },
  { key: "course", label: "Course" },
  { key: "date", label: "Registered on" },
  { key: "status", label: "Status" },
];
export const COURSES = ["Excel Basics", "Data Literacy", "Business Writing", "Record Keeping"];
export const RECORD_STATUSES = ["Confirmed", "Waiting", "Cancelled"];

export type IssueType = "Missing value" | "Invalid email" | "Invalid date" | "Ambiguous date" | "Date format" | "Text format" | "Not in list" | "Duplicate ID" | "Duplicate registration";
export type Issue = { row: number; recordId: string; field: Field; type: IssueType; detail: string };
export type Change = { row: number; recordId: string; field: Field; from: string; to: string; rule: string };

const label = (f: Field) => FIELDS.find((x) => x.key === f)!.label;
const tidy = (s: string) => s.trim().replace(/\s+/g, " ");
const isEmail = (s: string) => /^[^\s@()]+@[^\s@()]+\.[a-z]{2,}$/i.test(s);
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

const real = (y: number, m: number, d: number) => {
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
};
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Reads a date only when it has a single possible meaning. */
export function readDate(value: string): { iso: string } | { problem: "Invalid date" | "Ambiguous date" } {
  const v = tidy(value);
  let m = v.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m) return real(+m[1], +m[2], +m[3]) ? { iso: iso(+m[1], +m[2], +m[3]) } : { problem: "Invalid date" };
  m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    const [a, b, y] = [+m[1], +m[2], +m[3]];
    if (a <= 12 && b <= 12 && a !== b) return { problem: "Ambiguous date" };
    if (real(y, b, a)) return { iso: iso(y, b, a) };
    return real(y, a, b) ? { iso: iso(y, a, b) } : { problem: "Invalid date" };
  }
  m = v.match(/^(\d{1,2}) ([a-z]+) (\d{4})$/i);
  const month = m ? MONTHS.indexOf(m[2].toLowerCase()) + 1 : 0;
  return m && month && real(+m[3], month, +m[1]) ? { iso: iso(+m[3], month, +m[1]) } : { problem: "Invalid date" };
}

/** Finds every issue in a set of records. Row numbers start at 1. */
export function validate(records: RegistrationRecord[]): Issue[] {
  const issues: Issue[] = [];
  const ids = new Map<string, number>();
  const seen = new Map<string, string>();
  records.forEach((r, i) => {
    const add = (field: Field, type: IssueType, detail: string) => issues.push({ row: i + 1, recordId: r.id, field, type, detail });
    for (const { key } of FIELDS) {
      if (!tidy(r[key])) add(key, "Missing value", m`${label(key)} is empty.`);
      else if (r[key] !== tidy(r[key])) add(key, "Text format", "Extra spaces.");
    }
    const name = tidy(r.name);
    if (name && (name === name.toUpperCase() || name === name.toLowerCase())) add("name", "Text format", "Name is not in title case.");
    const email = tidy(r.email);
    if (email && !isEmail(email)) add("email", "Invalid email", "Not a complete email address.");
    else if (email !== email.toLowerCase()) add("email", "Text format", "Email is not in lowercase.");
    for (const [key, list] of [["course", COURSES], ["status", RECORD_STATUSES]] as const) {
      const v = tidy(r[key]);
      if (!v || list.includes(v)) continue;
      const match = list.some((x) => x.toLowerCase() === v.toLowerCase());
      add(key, match ? "Text format" : "Not in list", match ? "Letter case differs from the list." : m`“${v}” is not an accepted value.`);
    }
    if (tidy(r.date)) {
      const d = readDate(r.date);
      if ("problem" in d) add("date", d.problem, d.problem === "Ambiguous date" ? "Day and month could be swapped." : "This date does not exist or cannot be read.");
      else if (d.iso !== tidy(r.date)) add("date", "Date format", "Not in YYYY-MM-DD format.");
    }
    const id = tidy(r.id);
    if (ids.has(id)) add("id", "Duplicate ID", m`Also used in row ${ids.get(id)!}.`);
    else ids.set(id, i + 1);
    // One person may join several courses, so a duplicate needs the same email and course.
    if (email && tidy(r.course)) {
      const key = `${email.toLowerCase()}|${tidy(r.course).toLowerCase()}`;
      if (seen.has(key)) add("email", "Duplicate registration", m`Same email and course as ${seen.get(key)!}.`);
      else seen.set(key, id);
    }
  });
  return issues;
}

/**
 * Applies only corrections that have one possible answer and logs each of them.
 * Missing values, invalid values and duplicates are left for a person to decide.
 */
export function cleanRecords(records: RegistrationRecord[]): { records: RegistrationRecord[]; changes: Change[] } {
  const changes: Change[] = [];
  const cleaned = records.map((r, i) => {
    const next = { ...r };
    const set = (field: Field, to: string, rule: string) => {
      if (to === next[field]) return;
      changes.push({ row: i + 1, recordId: r.id, field, from: next[field], to, rule });
      next[field] = to;
    };
    for (const { key } of FIELDS) set(key, tidy(next[key]), "Remove extra spaces");
    if (next.name === next.name.toUpperCase() || next.name === next.name.toLowerCase())
      set("name", next.name.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase()), "Use title case for names");
    if (isEmail(next.email)) set("email", next.email.toLowerCase(), "Use lowercase for email addresses");
    for (const [key, list] of [["course", COURSES], ["status", RECORD_STATUSES]] as const) {
      const match = list.find((x) => x.toLowerCase() === next[key].toLowerCase());
      if (match) set(key, match, "Match the accepted value");
    }
    const d = next.date ? readDate(next.date) : null;
    if (d && "iso" in d) set("date", d.iso, "Use the YYYY-MM-DD date format");
    return next;
  });
  return { records: cleaned, changes };
}

export function summarise(records: RegistrationRecord[], issues = validate(records)) {
  const cells = records.length * FIELDS.length;
  const missing = issues.filter((i) => i.type === "Missing value").length;
  const rows = new Set(issues.map((i) => i.row)).size;
  const byType = new Map<IssueType, number>();
  issues.forEach((i) => byType.set(i.type, (byType.get(i.type) ?? 0) + 1));
  return { records: records.length, cells, missing, filled: cells - missing, rowsWithIssues: rows, readyRows: records.length - rows, issues: issues.length, byType: [...byType].sort((a, b) => b[1] - a[1]) };
}
