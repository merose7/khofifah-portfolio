import { m } from "@/lib/i18n";
import { siteRuns, tally } from "@/lib/results";
import { cleanRecords, summarise } from "@/lib/records";
import { cases } from "./qa/cases";
import { bugs } from "./qa/bugs";
import { rawRecords } from "./records";
import type { Block } from "./docs";

export const categories = ["QA Manual", "QA Automation", "Technical Writing", "Documentation & Business Analysis", "Data Entry & Administration", "AI-Assisted Workflows"] as const;
export type Category = (typeof categories)[number];
export type Origin = "Professional Experience" | "Personal Project" | "Portfolio Simulation" | "Academic Project";
type Link = { href: string; label: string };

export type Project = {
  slug: string;
  title: string;
  origin: Origin;
  categories: Category[];
  summary: string;
  skills: string[];
  tools: string[];
  featured?: boolean;
  overview: string;
  objective: string;
  scope: string[];
  approach: string[];
  samples: Link[];
  /** Optional evidence shown under "Work samples". */
  evidence?: Block[];
  /** Repository files whose content is shown on the page. */
  code?: { path: string; from: string; to: string; note: string };
  decisions: { title: string; text: string }[];
  outcomes: string[];
  lessons: string[];
  sources: string[];
};

const automated = cases.filter((c) => c.method === "Automated").length;
const manual = cases.length - automated;
const before = tally("1.0.0");
const after = tally("1.1.0");
const raw = summarise(rawRecords);
const { records: cleaned, changes } = cleanRecords(rawRecords);
const clean = summarise(cleaned);
const siteTests = Object.values(siteRuns).flatMap((r) => r?.tests ?? []);
const sitePassed = siteTests.filter((t) => t.status === "Passed").length;
const demo: Link = { href: "/demo/taskflow", label: "Open the TaskFlow demo" };

export const projects: Project[] = [
  {
    slug: "taskflow-manual-testing",
    title: "Test design and bug reports for TaskFlow",
    origin: "Portfolio Simulation",
    categories: ["QA Manual"],
    featured: true,
    summary: m`A complete test documentation set for a fictional task manager: ${cases.length} test cases, ${bugs.length} bug reports and a release summary.`,
    skills: ["Test design", "Boundary testing", "Bug reporting", "Traceability"],
    tools: ["TaskFlow demo", "Chromium", "Playwright for execution"],
    overview: "TaskFlow is a small task manager built for this portfolio. Version 1.0.0 contains seven defects that were added on purpose. Version 1.1.0 contains the fixes. Both can be opened in the browser, so every report can be checked.",
    objective: "Show the full path from a requirement to a release recommendation, with documents that a development team could use.",
    scope: ["Write testable requirements.", "Plan the tests and choose scenarios.", "Write detailed cases with data and expected results.", "Report each defect and retest the fix.", "Summarise the result for a release decision."],
    approach: ["Each requirement received at least one case. Negative and boundary cases were added where a rule has limits.", "Actions such as delete were tested with and without an active filter, because state often changes the result.", "Severity was set by the effect on the user. Priority was set separately.", "Every defect was linked to one test case, so a retest has a clear pass or fail."],
    samples: [{ href: "/qa-testing/test-plan", label: "Test plan" }, { href: "/qa-testing/test-cases", label: "Test cases" }, { href: "/qa-testing/bug-reports", label: "Bug reports" }, { href: "/qa-testing/traceability-matrix", label: "Traceability matrix" }, { href: "/qa-testing/test-summary", label: "Test summary" }, demo],
    decisions: [
      { title: "Keep both builds available", text: "A bug report is hard to judge when the bug no longer exists. Keeping version 1.0.0 online lets a reader follow the steps and see the defect." },
      { title: "Leave manual cases open", text: m`${manual} cases need human judgement: keyboard use, screen reader output and visual consistency. They stay marked as not executed until someone runs them.` },
    ],
    outcomes: [m`Version 1.0.0: ${before.passed} cases passed and ${before.failed} failed.`, m`Version 1.1.0: ${after.passed} cases passed, ${after.failed} failed and ${after.notRun} are not executed yet.`, m`Each of the ${bugs.length} defects is linked to a requirement, a test case and a screenshot.`],
    lessons: ["The basic delete test passed on the faulty version. Only a combination of search and delete found the most serious defect.", "Writing the expected result first makes unclear requirements visible. The 80-character limit needed the words “after surrounding spaces are removed”."],
    sources: ["src/content/qa/cases.ts", "src/content/qa/bugs.ts"],
  },
  {
    slug: "taskflow-playwright",
    title: "Playwright test suite for TaskFlow",
    origin: "Portfolio Simulation",
    categories: ["QA Automation"],
    featured: true,
    summary: m`${automated} automated browser tests that run on two versions of the same app and prove that the fixes work.`,
    skills: ["Test automation", "Stable locators", "Reusable helpers", "Failure analysis"],
    tools: ["Playwright Test", "TypeScript", "axe-core"],
    overview: "The suite automates the TaskFlow cases that have a clear pass or fail. It runs unchanged against version 1.0.0 and version 1.1.0. Playwright is a skill being developed, and this project is the practice ground.",
    objective: "Turn written test cases into reliable automated checks, and keep the link between both.",
    scope: ["Sign-in, session and navigation.", "Adding, editing and deleting tasks.", "Form validation and limits.", "Search, filters, empty and error states.", "An accessibility scan and a small-screen check."],
    approach: ["Every test starts with its case ID, so results can be matched to the documentation.", "Elements are found by role, label or test ID. No test depends on styling.", "Shared steps such as signing in or filling the form are in one helper class.", "Each test starts with fresh sample data and does not depend on another test.", "A failed test saves a screenshot and a trace."],
    samples: [{ href: "/qa-testing/execution-report", label: "Execution report" }, { href: "/qa-testing/regression-checklist", label: "Regression checklist" }, demo],
    code: { path: "tests/taskflow/tasks.spec.ts", from: 'test("TC-024', to: "\n  });\n", note: "The test that found the most serious defect." },
    decisions: [
      { title: "No automatic retries", text: "Retries would have hidden an occasional failure. Without them, the suite revealed a real navigation fault in the website build." },
      { title: "Expected failures stay failures", text: "The tests for version 1.0.0 are not marked as known failures. They fail, because the product is wrong." },
    ],
    outcomes: [m`Version 1.0.0: ${before.passed} of ${automated} tests passed. The ${before.failed} failures match the ${bugs.length} documented defects.`, m`Version 1.1.0: ${after.passed} of ${automated} tests passed.`, "The tests run in Chromium only. Other browsers have not been tested."],
    lessons: ["An occasional failure looked like a slow computer at first. Waiting longer did not help. The network log showed missing files, which was the real cause.", "A helper class is worth it only for steps used in several tests. Single-use steps are easier to read inside the test."],
    sources: ["tests/taskflow/helpers.ts", "tests/taskflow/session.spec.ts", "tests/taskflow/overview.spec.ts", "tests/taskflow/tasks.spec.ts", "playwright.config.ts"],
  },
  {
    slug: "taskflow-documentation",
    title: "Documentation set for TaskFlow",
    origin: "Portfolio Simulation",
    categories: ["Technical Writing"],
    featured: true,
    summary: "User manual, reference, release notes and procedures for one product, each written for a different reader.",
    skills: ["Writing for different readers", "Structure", "Screenshots", "Consistent terms"],
    tools: ["Structured content in TypeScript", "Playwright for screenshots and PDF export"],
    overview: "A set of documents for the TaskFlow demo. All of them describe the same product, so the terms, limits and messages have to agree.",
    objective: "Show how the same facts are presented to users, developers and support staff.",
    scope: ["User manual with screenshots.", "Reference for developers.", "Release notes.", "Procedure for reporting a defect.", "Meeting minutes and a technical report."],
    approach: ["Each document starts with its reader and purpose.", "Instructions use one action in each step and the exact words on the screen.", "The web preview and the PDF come from the same source, so they cannot differ.", "Screenshots are taken by a script from the current version of the product."],
    samples: [{ href: "/technical-writing/user-manual", label: "User manual" }, { href: "/technical-writing/api-reference", label: "Store reference" }, { href: "/technical-writing/release-notes", label: "Release notes" }, { href: "/technical-writing/sop-bug-reporting", label: "Defect reporting procedure" }, { href: "/technical-writing/technical-report", label: "Technical report" }],
    decisions: [
      { title: "Release notes without technical causes", text: "The bug reports explain what was wrong in the code. The release notes say only what users will notice." },
      { title: "Minutes start with decisions", text: "Most readers of meeting minutes want to know what was decided and what they have to do. The discussion comes last." },
    ],
    outcomes: ["Twelve technical writing samples, each available as a web page and a PDF.", "Each document has a number, a version and an entry in the document register."],
    lessons: ["Troubleshooting sections are faster to use when they list the message the user sees, not the cause.", "A reference has to state what a function does not do. “This function does not validate its input” prevents more mistakes than a long description."],
    sources: ["src/content/docs/writing-a.ts", "src/content/docs/writing-b.ts"],
  },
  {
    slug: "taskflow-requirements",
    title: "Requirements and diagrams for TaskFlow",
    origin: "Portfolio Simulation",
    categories: ["Documentation & Business Analysis"],
    summary: "A product idea, a specification, diagrams and a matrix that connects each requirement to its tests.",
    skills: ["Requirements writing", "Use cases", "Process mapping", "Acceptance criteria"],
    tools: ["UML", "Flowcharts", "SVG"],
    overview: "This project covers the work before development: describing a need, agreeing on the scope, and writing requirements that can be tested.",
    objective: "Show analysis documents that lead to clear decisions and testable requirements.",
    scope: ["Product requirements for a reminder feature.", "A software requirements specification with 13 numbered requirements.", "Use case, sequence and state diagrams.", "Two process flowcharts.", "A data dictionary."],
    approach: ["Problem and goal were written before any solution.", "Each requirement describes one behaviour and can pass or fail.", "Open questions are listed with the person who decides.", "Diagrams are used where the order or relationship matters. Each one is also explained in text."],
    samples: [{ href: "/technical-writing/prd", label: "Product requirements" }, { href: "/technical-writing/srs", label: "Requirements specification" }, { href: "/technical-writing/uml-diagrams", label: "UML diagrams" }, { href: "/technical-writing/process-flowcharts", label: "Process flowcharts" }, { href: "/qa-testing/traceability-matrix", label: "Traceability matrix" }],
    evidence: [{ diagram: "defect-flow" }],
    decisions: [
      { title: "State what is not included", text: "Both the product requirements and the specification list what is out of scope, so nobody has to guess." },
      { title: "Admit missing data", text: "The success measure for reminders needs a baseline that does not exist. The document says so instead of inventing a target." },
    ],
    outcomes: ["All 13 requirements are linked to at least one test case.", "The matrix shows which requirements are verified and which are still open."],
    lessons: ["“Overdue” seemed obvious until it was defined. The definition made it possible to show that the dashboard count was wrong.", "User needs in this sample are assumptions. In a real project they would be checked with users first."],
    sources: ["src/content/qa/requirements.ts", "src/components/Diagram.tsx"],
  },
  {
    slug: "registration-data-cleanup",
    title: "Checking and cleaning registration data",
    origin: "Portfolio Simulation",
    categories: ["Data Entry & Administration"],
    featured: true,
    summary: m`${raw.records} fictional training registrations with typical entry errors, a checker that finds them and a log of every correction.`,
    skills: ["Data validation", "Duplicate detection", "Data cleaning", "Excel"],
    tools: ["Microsoft Excel format", "Excel formulas", "TypeScript"],
    overview: "The dataset imitates a registration list that several people have filled in. It contains missing values, different date formats, duplicates and values that are not on the list.",
    objective: "Make the data consistent without changing its meaning, and show clearly what still needs a decision.",
    scope: ["Define rules for each column.", "Find every record that breaks a rule.", "Correct what has one possible answer.", "List the rest for a person to decide.", "Deliver a workbook with data, log and summary."],
    approach: ["Spaces, letter case and clear date formats are corrected automatically.", "Missing values, invalid email addresses and dates such as 04/03/2025 are not corrected. They could mean more than one thing.", "A duplicate needs the same email address and the same course, because one person can join several courses.", "Every change is logged with the old value, the new value and the rule."],
    samples: [{ href: "/data-administration", label: "Interactive data checker" }, { href: "/data-administration#workbook", label: "Excel workbook" }],
    evidence: [{ table: { head: ["Measure", "Before", "After"], rows: [["Records", String(raw.records), String(clean.records)], ["Issues found", String(raw.issues), String(clean.issues)], ["Records without issues", String(raw.readyRows), String(clean.readyRows)], ["Corrections logged", "0", String(changes.length)]] } }],
    decisions: [
      { title: "Do not delete duplicates automatically", text: "Two registrations with the same email address and course are probably a duplicate, but someone should confirm which one to keep." },
      { title: "Do not guess dates", text: "04/03/2025 can be 4 March or 3 April. The record is marked for review." },
    ],
    outcomes: [m`${changes.length} corrections were applied and logged.`, m`Records without issues went from ${raw.readyRows} to ${clean.readyRows} of ${raw.records}.`, m`${clean.issues} issues remain and are listed for a decision.`],
    lessons: ["Names cannot be used to find duplicates. One person in this dataset has two valid registrations for different courses.", "A correction log is more useful than a clean file alone, because someone can check or reverse each change."],
    sources: ["src/lib/records.ts", "src/content/records.ts", "scripts/build-workbook.mjs"],
  },
  {
    slug: "ai-assisted-test-design",
    title: "AI-assisted test design with review",
    origin: "Portfolio Simulation",
    categories: ["AI-Assisted Workflows", "QA Manual"],
    summary: "Nine test ideas from an AI tool for one requirement. Some were useful, some were wrong, and each decision is explained.",
    skills: ["Critical review", "Test design", "Responsible use of AI"],
    tools: ["Claude", "Playwright"],
    overview: "One TaskFlow requirement was given to an AI tool to get test ideas. Each idea was then compared with the requirement and, where possible, with a real test result.",
    objective: "Show where AI saves time in test preparation and where it misleads.",
    scope: ["One requirement: adding a task (FR-05).", "Nine ideas with a decision for each.", "Results only for ideas that became executed tests."],
    approach: ["The tool received only fictional requirements.", "Each idea was kept, rejected or turned into a question.", "A kept idea counts as verified only when a test has been executed."],
    samples: [{ href: "/ai-assisted-qa", label: "Worked example" }, { href: "/qa-testing/test-cases", label: "Resulting test cases" }],
    decisions: [
      { title: "Show rejected ideas", text: "A list of only good ideas would suggest that the output can be used without checking. It cannot." },
      { title: "Separate ideas from findings", text: "An idea says what might go wrong. A finding needs a test result. The example keeps them in different columns." },
    ],
    outcomes: ["The idea to test a title made only of spaces led to a case that found BUG-001.", "Two ideas contradicted the documented rules and were rejected.", "Two ideas showed questions that the requirement does not answer."],
    lessons: ["AI ideas often describe what is common in other products, not what this requirement says.", "The tool was most useful for limits and unusual input."],
    sources: ["src/content/ai.ts"],
  },
  {
    slug: "portfolio-website",
    title: "This portfolio website",
    origin: "Personal Project",
    categories: ["QA Automation", "AI-Assisted Workflows"],
    summary: "A static website whose documents, dashboards and downloads come from shared data, tested like any other product.",
    skills: ["Content structure", "Website testing", "Accessibility checks"],
    tools: ["Next.js", "TypeScript", "Playwright", "axe-core", "Claude Code"],
    overview: "The site was built with an AI coding tool from a written brief. It has no server, database or tracking. All samples are fictional.",
    objective: "Give recruiters evidence they can open, and test the site with the same care as the samples it shows.",
    scope: ["Pages, navigation and two themes.", "Search and filters for projects and documents.", "Downloads for documents, the workbook and the CV.", "Tests on a desktop and a mobile screen size."],
    approach: ["Content is stored separately from the layout, so it can be updated in one place.", "Test results are read from the Playwright report. They are not typed in.", "A download button appears only when the file exists.", "Each page is checked for broken links, console errors, accessibility problems and horizontal scrolling."],
    samples: [{ href: "/projects/portfolio-website#test-results", label: "Website test results" }],
    decisions: [
      { title: "A static site", text: "Nothing on the site needs a login or a server, so there is less to maintain and nothing to leak." },
      { title: "No contact form", text: "A form needs a service to deliver messages. A direct email link is simpler and works." },
    ],
    outcomes: siteTests.length ? [m`${sitePassed} of ${siteTests.length} website tests passed in the latest recorded run.`] : ["The website tests have not been executed yet."],
    lessons: ["One navigation test failed about once in a hundred runs. The cause was prefetch files that received the wrong names when the site was built on Windows. A build step now corrects them.", "Repeating the suite several times was necessary to prove that the fault was gone."],
    sources: ["tests/site", "scripts/fix-export.mjs", "docs/PORTFOLIO_QA_REPORT.md"],
  },
  {
    slug: "maxxima-documentation-qa",
    title: "Documentation and QA at PT Maxxima Innovative Engineering",
    origin: "Professional Experience",
    categories: ["Technical Writing", "QA Manual"],
    summary: "Current role: technical documentation, manual testing and quality checks for software projects.",
    skills: ["User manuals", "Functional testing", "Bug reports", "Meeting minutes"],
    tools: ["Microsoft Office"],
    overview: "Current position since February 2026, combining technical writing with manual QA and QA/QC. Project names and documents belong to the employer and its clients, so they are not shown here.",
    objective: "Give project teams complete, reviewed documents and clear information about software problems.",
    scope: ["Prepare user manuals, functional specifications and data dictionaries from project requirements.", "Prepare meeting minutes, reports and project deliverables.", "Run manual functional tests and quality checks.", "Write test scenarios and bug reports.", "Support UI/UX mockups and flowcharts when assigned."],
    approach: ["Documents are prepared from project requirements.", "Reviews and open points are coordinated with the teams involved."],
    samples: [{ href: "/technical-writing/user-manual", label: "Similar sample: user manual" }, { href: "/qa-testing/bug-reports", label: "Similar sample: bug reports" }],
    decisions: [{ title: "Use fictional samples", text: "The linked documents were written for a fictional product. They show the type of work, not the employer's material." }],
    outcomes: ["No results or figures are published, because they cannot be shown without confidential material."],
    lessons: ["Work experience can be discussed in an interview within the limits of confidentiality."],
    sources: [],
  },
];

export const findProject = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(m`Unknown project: ${slug}`);
  return p;
};
