import * as qa from "./qa";
import * as a from "./writing-a";
import * as b from "./writing-b";
import type { Doc } from "./types";

export type { Block, Doc } from "./types";

export const writingDocs: Doc[] = [a.userManual, a.srs, a.functionalSpec, a.prd, a.dataDictionary, b.apiReference, b.flowcharts, b.uml, b.minutes, b.releaseNotes, b.sop, b.technicalReport];
export const qaDocs: Doc[] = [qa.testPlan, qa.testScenarios, qa.testCases, qa.bugReports, qa.traceability, qa.executionReport, qa.regressionChecklist, qa.testSummary];
export const allDocs: Doc[] = [...writingDocs, ...qaDocs];

export const docHref = (d: Doc) => `/${d.section}/${d.slug}`;
export const docPdf = (d: Doc) => `/files/${d.docNo.toLowerCase()}-${d.slug}.pdf`;
export const findDoc = (slug: string) => {
  const doc = allDocs.find((d) => d.slug === slug);
  if (!doc) throw new Error(`Unknown document: ${slug}`);
  return doc;
};
