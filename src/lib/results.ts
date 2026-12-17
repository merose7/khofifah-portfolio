import raw from "@/content/generated/results.json";
import { bugs, type Bug } from "@/content/qa/bugs";
import { cases, type TestCase } from "@/content/qa/cases";
import { manualResults } from "@/content/qa/manual-results";
import { m } from "./i18n";

export type Outcome = "Passed" | "Failed" | "Not executed yet";
type CaseResult = { status: "Passed" | "Failed"; durationMs: number; file: string; error?: string; screenshot?: string };
type Run = { runAt: string; playwright: string; browser: string; results: Record<string, CaseResult> };
type SiteTest = { title: string; status: "Passed" | "Failed" | "Skipped"; durationMs: number; error?: string };
export type SiteRun = { runAt: string; playwright: string; browser: string; tests: SiteTest[] };
const data = raw as unknown as { taskflow: Partial<Record<string, Run>>; site: Partial<Record<string, SiteRun>> };

export const builds = ["1.0.0", "1.1.0"] as const;
export const getRun = (build: string) => data.taskflow[build];
export const siteRuns = data.site;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(iso));

export function outcome(c: TestCase, build: string) {
  const result = getRun(build)?.results[c.id];
  const manual = manualResults.find((m) => m.id === c.id && m.build === build);
  if (manual) return { status: manual.status as Outcome, actual: m`${manual.actual} Tested by ${manual.tester} on ${manual.date}.`, bug: undefined, result: undefined };
  const status: Outcome = result?.status ?? "Not executed yet";
  const bug = bugs.find((b) => b.testCase === c.id);
  const actual =
    status === "Passed" ? "As expected." : status === "Failed" ? (bug ? m`${bug.actual} See ${bug.id}.` : (result?.error ?? "See the error output.")) : "Not executed yet.";
  return { status, actual, bug: status === "Failed" ? bug : undefined, result };
}

export function tally(build: string) {
  const all = cases.map((c) => outcome(c, build).status);
  const count = (s: Outcome) => all.filter((x) => x === s).length;
  return { total: all.length, passed: count("Passed"), failed: count("Failed"), notRun: count("Not executed yet") };
}

/** A bug is closed only when its test failed on 1.0.0 and passed on 1.1.0. */
export function bugStatus(b: Bug) {
  const before = getRun("1.0.0")?.results[b.testCase]?.status;
  const after = getRun("1.1.0")?.results[b.testCase]?.status;
  if (after === "Passed" && before === "Failed") return "Closed";
  if (after === "Failed") return "Reopened";
  return before === "Failed" ? "Awaiting retest" : "Not reproduced yet";
}

export const defectsOnly = (build: string) =>
  cases.filter((c) => outcome(c, build).status === "Failed" && !bugs.some((b) => b.testCase === c.id)).map((c) => c.id);
