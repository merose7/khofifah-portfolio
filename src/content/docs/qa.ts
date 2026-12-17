import { m, numbered } from "@/lib/i18n";
import { bugStatus, builds, formatDate, getRun, outcome, tally } from "@/lib/results";
import { bugs } from "../qa/bugs";
import { cases } from "../qa/cases";
import { requirements } from "../qa/requirements";
import { DOC_DATE, type Block, type Doc } from "./types";

const base = { section: "qa-testing" as const, version: "1.0", date: DOC_DATE };
const manual = cases.filter((c) => c.method === "Manual");
const regression = cases.filter((c) => c.regression);
const NEW = "1.1.0";
const OLD = "1.0.0";

const runRow = (build: string) => {
  const t = tally(build);
  const run = getRun(build);
  return [build, run ? formatDate(run.runAt) : "Not executed yet", String(t.passed), String(t.failed), String(t.notRun), String(t.total)];
};
const runTable: Block = { table: { head: ["Build", "Run on", "Passed", "Failed", "Not executed yet", "Total"], rows: builds.map(runRow) } };

export const testPlan: Doc = {
  ...base,
  slug: "test-plan",
  docNo: "TF-TP-001",
  kind: "Test plan",
  title: "TaskFlow test plan",
  purpose: "Agree on what will be tested, how, and when testing is finished.",
  audience: "The product owner, developers and testers.",
  structure: "Scope, approach, environment, entry and exit criteria, and risks.",
  blocks: [
    { h2: "Objective" },
    { p: "Check that TaskFlow meets its [requirements](/technical-writing/srs) and that the defects found in 1.0.0 are fixed in 1.1.0." },
    { h2: "Scope" },
    { table: { head: ["In scope", "Out of scope"], rows: [
      ["Sign-in, session and navigation", "Security testing: sign-in is a mock"],
      ["Dashboard, projects, tasks, search and filters", "Performance and load testing: there is no server"],
      ["Validation, empty and error states", "Data exchange with other systems"],
      ["Basic accessibility and small screens", "A full accessibility audit"],
    ] } },
    { h2: "Approach" },
    { ul: ["**Functional tests** cover each requirement with positive and negative cases.", "**Boundary tests** check the values on both sides of each limit.", "**Regression tests** repeat the cases that found a defect, together with the main user paths.", "**Accessibility checks** combine an automated scan with manual keyboard and screen reader tests.", m`**Automation** covers ${cases.length - manual.length} of ${cases.length} cases with Playwright. The other ${manual.length} need human judgement.`] },
    { h2: "Environment and data" },
    { table: { head: ["Item", "Detail"], rows: [
      ["Application", "TaskFlow 1.0.0 and 1.1.0, served as a production build on a local computer"],
      ["Automated tests", "Chromium with Playwright"],
      ["Screen sizes", "1280 × 720 and 360 × 740"],
      ["Test data", "Nine synthetic tasks in three projects. Due dates are relative to the test date."],
      ["Account", "One demo account"],
    ] } },
    { h2: "Entry criteria" },
    { ul: ["The requirements are reviewed.", "The build opens and the demo account can sign in."] },
    { h2: "Exit criteria" },
    { ul: ["All planned cases have been executed.", "No critical or major defect is open.", "Every fixed defect has passed its retest."] },
    { h2: "Risks" },
    { table: { head: ["Risk", "Effect", "Response"], rows: [
      ["Only Chromium is automated", "Problems in Firefox or Safari may be missed", "Check the main paths by hand in a second browser"],
      ["Due dates depend on today", "Tests could fail on a different date", "Calculate every date from the current day"],
      ["Automated scans find only some accessibility problems", "Barriers may stay unnoticed", "Run the manual cases TC-036 and TC-037"],
    ] } },
    { h2: "Deliverables" },
    { p: "[Test scenarios](/qa-testing/test-scenarios), [test cases](/qa-testing/test-cases), [bug reports](/qa-testing/bug-reports), [traceability matrix](/qa-testing/traceability-matrix), [execution report](/qa-testing/execution-report), [regression checklist](/qa-testing/regression-checklist) and [summary report](/qa-testing/test-summary)." },
  ],
};

const scenarioGoals: Record<string, string> = {
  "FR-01": "Sign in with correct, incorrect, empty and malformed details",
  "FR-02": "Protect pages without a session and move between pages",
  "FR-03": "Compare the dashboard with the task list",
  "FR-04": "Review projects and open their tasks",
  "FR-05": "Add tasks with valid values, invalid values and values at the limits",
  "FR-06": "Change an existing task and reject invalid changes",
  "FR-07": "Delete from a full and a filtered list, and cancel a deletion",
  "FR-08": "Search with part of a title and different letter cases",
  "FR-09": "Use filters alone, together and after clearing them",
  "FR-10": "Handle no results and a failed load",
  "NFR-01": "Use the product with a keyboard and assistive technology",
  "NFR-02": "Use the product on a small screen and in both themes",
  "NFR-03": "Reload the page after a change",
};

export const testScenarios: Doc = {
  ...base,
  slug: "test-scenarios",
  docNo: "TF-TS-001",
  kind: "Test scenarios",
  title: "TaskFlow test scenarios",
  purpose: "List the situations to test before writing detailed steps, so that gaps are easy to see.",
  audience: "Testers, and the product owner who confirms the coverage.",
  structure: "One scenario for each requirement, with the detailed cases that belong to it.",
  blocks: [
    { h2: "Scenarios" },
    { table: { head: ["Scenario", "Requirement", "What is tested", "Test cases"], rows: requirements.map((r, i) => [`TS-${String(i + 1).padStart(2, "0")}`, r.id, scenarioGoals[r.id], cases.filter((c) => c.req === r.id).map((c) => c.id).join(", ")]) } },
    { h2: "How the cases were chosen" },
    { ul: ["**Equivalence:** one value for each group that should behave the same, such as a valid title.", "**Boundaries:** title lengths of 2, 3, 80 and 81 characters.", "**State:** the same action with and without an active filter or session.", "**Combination:** two features used together, such as search and delete."] },
  ],
};

export const testCases: Doc = {
  ...base,
  slug: "test-cases",
  docNo: "TF-TC-001",
  kind: "Test cases",
  title: "TaskFlow test cases",
  purpose: "Give exact steps, data and expected results, so that different people get the same outcome.",
  audience: "Testers and reviewers.",
  structure: m`Each case states its requirement, precondition, data, steps and expected result. Actual results are for build ${NEW} and come from the test run.`,
  blocks: cases.flatMap((c): Block[] => {
    const o = outcome(c, NEW);
    return [
      { h3: m`${c.id}: ${c.title}` },
      { table: { head: ["Item", "Detail"], rows: [
        ["Requirement", c.req],
        ["Type and priority", m`${c.type}, ${c.priority.toLowerCase()} priority, ${c.method.toLowerCase()}`],
        ["Precondition", c.pre],
        ["Test data", c.data],
        ["Steps", numbered(c.steps)],
        ["Expected result", c.expected],
        [m`Actual result (${NEW})`, o.actual],
        ["Status", o.status],
      ] } },
    ];
  }),
};

export const bugReports: Doc = {
  ...base,
  slug: "bug-reports",
  docNo: "TF-BR-001",
  kind: "Bug reports",
  title: "TaskFlow 1.0.0 bug reports",
  purpose: "Describe each defect so that a developer can reproduce it on the first attempt.",
  audience: "Developers, testers and the product owner.",
  structure: "Each report separates expected from actual results and includes the screenshot from the failed test.",
  blocks: [
    { note: "These defects were placed in TaskFlow 1.0.0 on purpose. To reproduce one, open the [demo with build 1.0.0](/demo/taskflow?build=1.0.0) and follow the steps." },
    ...bugs.flatMap((b): Block[] => {
      const result = getRun(OLD)?.results[b.testCase];
      return [
        { h2: m`${b.id}: ${b.title}` },
        { table: { head: ["Item", "Detail"], rows: [
          ["Severity and priority", m`${b.severity}, ${b.priority.toLowerCase()} priority`],
          ["Status", m`${bugStatus(b)}. Found in ${OLD}, fix in ${NEW}.`],
          ["Requirement and test", m`${b.req}, ${b.testCase}`],
          ["Environment", getRun(OLD) ? m`Chromium, 1280 × 720, tested on ${formatDate(getRun(OLD)!.runAt)}` : "Not executed yet"],
          ["Precondition", b.pre],
          ["Steps", numbered(b.steps)],
          ["Expected result", b.expected],
          ["Actual result", b.actual],
          ["Effect on users", b.impact],
          ["Suggested fix", b.fix],
        ] } },
        ...(result?.screenshot ? [{ img: result.screenshot, alt: m`TaskFlow 1.0.0 at the moment ${b.testCase} failed`, caption: m`Screenshot taken by Playwright when ${b.testCase} failed on build ${OLD}.` }] : []),
      ];
    }),
  ],
};

export const traceability: Doc = {
  ...base,
  slug: "traceability-matrix",
  docNo: "TF-RTM-001",
  kind: "Requirements traceability matrix",
  title: "TaskFlow requirements traceability matrix",
  purpose: "Show that every requirement is tested and which ones are still open.",
  audience: "The product owner, testers and auditors.",
  structure: "One row for each requirement, from the statement to its test cases, defects and current result.",
  blocks: [
    { h2: "Matrix" },
    { table: { head: ["Requirement", "Area", "Test cases", "Defects in 1.0.0", m`Result on ${NEW}`], rows: requirements.map((r) => {
      const linked = cases.filter((c) => c.req === r.id);
      const states = linked.map((c) => outcome(c, NEW).status);
      const open = states.filter((s) => s === "Not executed yet").length;
      const failed = states.filter((s) => s === "Failed").length;
      const result = failed ? m`${failed} failed` : open ? m`${states.length - open} passed, ${open} not executed yet` : "All passed";
      return [r.id, r.area, linked.map((c) => c.id).join(", "), bugs.filter((b) => b.req === r.id).map((b) => b.id).join(", ") || "None", result];
    }) } },
    { h2: "How to read it" },
    { p: "A requirement is verified only when all of its test cases have passed. A requirement with cases that are not executed yet is still open, even if every automated test has passed." },
  ],
};

export const executionReport: Doc = {
  ...base,
  slug: "execution-report",
  docNo: "TF-TE-001",
  kind: "Test execution report",
  title: "TaskFlow test execution report",
  purpose: "Record the result of every test case on both builds.",
  audience: "Testers and the product owner.",
  structure: "Totals first, then one row for each test case. All values are read from the Playwright report file.",
  blocks: [
    { h2: "Totals" },
    runTable,
    { p: m`Tool: Playwright ${getRun(NEW)?.playwright ?? ""} with Chromium. The ${manual.length} cases that are not executed yet are manual cases: ${manual.map((c) => c.id).join(", ")}.` },
    { h2: "Results by test case" },
    { table: { head: ["ID", "Test case", OLD, NEW, "Defect"], rows: cases.map((c) => [c.id, c.title, outcome(c, OLD).status, outcome(c, NEW).status, outcome(c, OLD).bug?.id ?? ""]) } },
  ],
};

export const regressionChecklist: Doc = {
  ...base,
  slug: "regression-checklist",
  docNo: "TF-RC-001",
  kind: "Regression test checklist",
  title: "TaskFlow regression checklist",
  purpose: "Give a short list of checks to repeat after every change.",
  audience: "Testers and developers before a release.",
  structure: "The main user paths and every case that has found a defect. The result column shows the latest run.",
  blocks: [
    { h2: "When to use it" },
    { p: "Run this list for every new build. Run the complete set of test cases when a requirement changes." },
    { h2: "Checklist" },
    { table: { head: ["ID", "Check", "Why it is included", m`Result on ${NEW}`], rows: regression.map((c) => {
      const bug = bugs.find((b) => b.testCase === c.id);
      return [c.id, c.title, bug ? m`Found ${bug.id}` : "Main user path", outcome(c, NEW).status];
    }) } },
    { h2: "Keeping the list useful" },
    { ul: ["Add a case whenever a defect is found.", "Remove a case when its function is removed.", "Review the list if it takes too long to run after each change."] },
  ],
};

const oldTally = tally(OLD);
const newTally = tally(NEW);
const closed = bugs.filter((b) => bugStatus(b) === "Closed").length;
const ready = newTally.notRun === 0 && newTally.failed === 0;

export const testSummary: Doc = {
  ...base,
  slug: "test-summary",
  docNo: "TF-SR-001",
  kind: "Test summary report",
  title: "TaskFlow 1.1.0 test summary",
  purpose: "Help the product owner decide whether 1.1.0 can be released.",
  audience: "The product owner. No testing knowledge is needed.",
  structure: "Recommendation first, then the evidence and the open risks.",
  blocks: [
    { h2: "Recommendation" },
    { p: ready
      ? "Version 1.1.0 meets the exit criteria in the test plan."
      : newTally.failed
        ? m`Do not release 1.1.0 yet. ${newTally.failed} test cases failed.`
        : m`Version 1.1.0 is not ready for a final decision. All ${newTally.passed} executed test cases passed, but ${newTally.notRun} manual cases have not been executed yet. They cover keyboard use, screen readers and visual consistency.` },
    { h2: "Results" },
    runTable,
    { h2: "Defects" },
    { p: m`Version 1.0.0 failed ${oldTally.failed} test cases, each linked to one defect. ${closed} of ${bugs.length} defects are closed after the retest on 1.1.0.` },
    { table: { head: ["Defect", "Severity", "Title", "Status"], rows: bugs.map((b) => [b.id, b.severity, b.title, bugStatus(b)]) } },
    { h2: "Exit criteria" },
    { table: { head: ["Criterion", "Met"], rows: [
      ["All planned cases have been executed", newTally.notRun ? m`No. ${newTally.notRun} are open.` : "Yes"],
      ["No critical or major defect is open", bugs.some((b) => b.severity !== "Minor" && bugStatus(b) !== "Closed") ? "No" : "Yes"],
      ["Every fixed defect has passed its retest", closed === bugs.length ? "Yes" : "No"],
    ] } },
    { h2: "Remaining risks" },
    { ul: ["Firefox and Safari have not been tested.", ...(newTally.notRun ? ["Keyboard and screen reader use has been checked only by automated tests."] : [])] },
  ],
};
