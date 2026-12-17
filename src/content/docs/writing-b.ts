import { m } from "@/lib/i18n";
import { bugs } from "../qa/bugs";
import { DOC_DATE, type Doc } from "./types";

const base = { section: "technical-writing" as const, version: "1.0", date: DOC_DATE };

export const flowcharts: Doc = {
  ...base,
  slug: "process-flowcharts",
  docNo: "TF-PF-001",
  kind: "Process flowcharts",
  title: "Defect and document review processes",
  purpose: "Show who does what, and where a decision changes the next step.",
  audience: "New team members and anyone who reports defects or reviews documents.",
  structure: "One chart for each process, with the same steps in words for readers who cannot use the image.",
  blocks: [
    { h2: "Defect process" },
    { diagram: "defect-flow" },
    { ol: ["The tester writes a report with steps, expected and actual results.", "The team reviews the report and decides whether to fix it now. If not, the reason is recorded and the report is deferred.", "The developer fixes the defect and states the build that contains the fix.", "The tester repeats the original steps on that build. If the defect is gone, the report is closed. If not, it goes back to the developer."] },
    { h2: "Document review process" },
    { diagram: "review-flow" },
    { ol: ["The writer prepares a draft from the requirements and the product itself.", "A subject expert checks that the content is correct.", "If changes are needed, the writer updates the draft and sends it back.", "When the content is correct, the writer checks language, links and formatting.", "The document gets a version number and is added to the document register."] },
  ],
};

export const uml: Doc = {
  ...base,
  slug: "uml-diagrams",
  docNo: "TF-UML-001",
  kind: "UML and use case diagrams",
  title: "UML diagrams for TaskFlow",
  purpose: "Give developers and testers a shared picture of who uses the system and how it responds.",
  audience: "Developers, testers and analysts.",
  structure: "From the outside in: use cases, then one interaction, then the states of one object.",
  blocks: [
    { h2: "Use case diagram" },
    { diagram: "use-case" },
    { h3: "Use case: Delete a task" },
    { table: { head: ["Part", "Description"], rows: [
      ["Actor", "Team member"],
      ["Precondition", "The user is signed in and the task list is open."],
      ["Main flow", "1. The user selects Delete for a task. 2. The system names the task and asks for confirmation. 3. The user confirms. 4. The system removes that task and updates the count."],
      ["Alternative flow", "3a. The user cancels. The system closes the message and nothing changes."],
      ["Result", "Only the named task is removed."],
      ["Requirement", "FR-07"],
    ] } },
    { h2: "Sign-in sequence" },
    { diagram: "login-sequence" },
    { p: "The check happens in the browser because the demo has no server. In a real product, the store would be replaced by an authentication service." },
    { h2: "Task states" },
    { diagram: "task-states" },
    { p: "The chart shows the usual path. The edit form lets a user move a task between any two states, and a task can be deleted from every state." },
  ],
};

export const minutes: Doc = {
  ...base,
  slug: "meeting-minutes",
  docNo: "TF-MM-001",
  kind: "Meeting minutes",
  title: "TaskFlow 1.0.0 defect review",
  purpose: "Record decisions and actions so that people who were absent can continue the work.",
  audience: "The project team.",
  structure: "Decisions and actions come first because most readers need only those. The discussion follows in short notes.",
  blocks: [
    { note: "The meeting and the people in these minutes are fictional. The defects are the ones documented in this portfolio." },
    { h2: "Meeting details" },
    { table: { head: ["Item", "Detail"], rows: [
      ["Subject", "Review of defects found in TaskFlow 1.0.0"],
      ["Format", "Online, 45 minutes"],
      ["Present", "Nadia (product owner), Reno (developer), Tari (tester and note-taker)"],
      ["Absent", "Yoga (designer)"],
    ] } },
    { h2: "Decisions" },
    { ol: ["Version 1.0.0 will not be released, because BUG-004 can delete the wrong task.", "All seven defects will be fixed in version 1.1.0.", "Every fix needs an automated regression test before the defect is closed."] },
    { h2: "Actions" },
    { table: { head: ["No.", "Action", "Owner", "Due"], rows: [
      ["A-1", "Fix BUG-004 and BUG-001 first", "Reno", "2 days after the meeting"],
      ["A-2", "Fix the remaining five defects", "Reno", "4 days after the meeting"],
      ["A-3", "Run all automated tests on 1.1.0", "Tari", "5 days after the meeting"],
      ["A-4", "Check the error message design on small screens", "Yoga", "5 days after the meeting"],
      ["A-5", "Run the manual keyboard and screen reader tests", "Tari", "Next meeting"],
    ] } },
    { h2: "Discussion" },
    { h3: "BUG-004: wrong task deleted" },
    { p: "Tari showed the defect with the search term “refund”. Reno explained that the row number came from the filtered list but was used on the full list. Everyone agreed that this blocks the release." },
    { h3: "BUG-003: 81 characters accepted" },
    { p: "Reno asked whether one extra character matters. Nadia wants the product and the specification to match, so it will be fixed. It does not block the release." },
    { h2: "Next meeting" },
    { p: "After the 1.1.0 test run. Topic: release decision." },
  ],
};

export const releaseNotes: Doc = {
  ...base,
  slug: "release-notes",
  docNo: "TF-RN-110",
  kind: "Release notes",
  title: "TaskFlow 1.1.0 release notes",
  purpose: "Tell users what changed and whether they need to do anything.",
  audience: "TaskFlow users. Defect numbers are included for the support team.",
  structure: "The most important change first, written as what the user will notice. No internal technical details.",
  blocks: [
    { h2: "Summary" },
    { p: "Version 1.1.0 fixes seven problems from version 1.0.0. The most important one: deleting a task from a filtered list now always removes the task you chose." },
    { p: "You do not need to do anything. The new version is selected by default in the [TaskFlow demo](/demo/taskflow)." },
    { h2: "Fixed" },
    { ul: ["**Deleting:** deleting from a searched or filtered list no longer removes a different task. (BUG-004)", "**Titles:** a title made only of spaces is no longer accepted. (BUG-001)", "**Titles:** the limit is now exactly 80 characters. (BUG-003)", "**Search:** capital letters no longer matter. “review” finds “Review homepage copy”. (BUG-002)", "**Filters:** Clear filters now also resets the priority. (BUG-005)", "**Dashboard:** completed tasks are no longer counted as overdue. (BUG-007)", "**Accessibility:** screen readers can now connect each form error to its field. (BUG-006)"] },
    { h2: "Good to know" },
    { ul: ["Changing the build in the demo restores the sample data.", "Tasks are still removed when you close the browser tab. This is intended for the demo."] },
  ],
};

export const sop: Doc = {
  ...base,
  slug: "sop-bug-reporting",
  docNo: "TF-SOP-001",
  kind: "Standard operating procedure",
  title: "Reporting a software defect",
  purpose: "Make sure every defect report can be reproduced by someone who did not see the problem.",
  audience: "Anyone who tests or uses the product and finds a problem.",
  structure: "Scope and responsibilities, then the procedure in order, then a checklist for daily use.",
  blocks: [
    { h2: "Scope" },
    { p: "This procedure starts when someone notices a problem and ends when the report is submitted for review. It does not cover requests for new features." },
    { h2: "Responsibilities" },
    { table: { head: ["Role", "Responsibility"], rows: [
      ["Reporter", "Reproduces the problem and writes the report."],
      ["Tester", "Checks the report, confirms the severity and repeats the test after the fix."],
      ["Product owner", "Sets the priority and decides when it will be fixed."],
    ] } },
    { h2: "Procedure" },
    { ol: ["Repeat the problem at least twice. If it happens only sometimes, write down how often.", "Search the existing reports. If the problem is already listed, add your information there and stop.", "Write a title that says what goes wrong and where. Avoid “does not work”.", "List the starting conditions and every step, one action in each step.", "Write the expected result and name the requirement it comes from.", "Write the actual result. Describe what you saw, not what you think the cause is.", "Add the build number, browser and device.", "Attach a screenshot. Remove or cover personal data first.", "Suggest a severity with the table below and submit the report."] },
    { h2: "Severity levels" },
    { table: { head: ["Severity", "Use it when", "Example"], rows: [
      ["Critical", "Data is lost or damaged, or a main function cannot be used at all.", "BUG-004"],
      ["Major", "A function gives a wrong result or excludes some users.", "BUG-002, BUG-006"],
      ["Minor", "The result is wrong but the user can still finish the task.", "BUG-003"],
    ] } },
    { p: "Severity describes the effect. Priority describes how soon it should be fixed. They can differ." },
    { h2: "Checklist before submitting" },
    { ul: ["The title describes the problem.", "Another person can follow the steps.", "Expected and actual results are separate.", "The build number is included.", "The screenshot contains no personal data."] },
  ],
};

const causes: [string, string[], string][] = [
  ["Input rules", ["BUG-001", "BUG-003"], "Test empty, blank and boundary values for every text field."],
  ["List and filter state", ["BUG-004", "BUG-005"], "Repeat every list action with a filter active."],
  ["Text comparison", ["BUG-002"], "Include different letter cases in search tests."],
  ["Business rule", ["BUG-007"], "Turn each definition in the specification into a test."],
  ["Accessibility", ["BUG-006"], "Check accessible names and descriptions, not only visible text."],
];

export const technicalReport: Doc = {
  ...base,
  slug: "technical-report",
  docNo: "TF-TR-001",
  kind: "Technical report",
  title: "Defect analysis of TaskFlow 1.0.0",
  purpose: "Group the defects by cause and suggest checks that would find similar ones earlier.",
  audience: "The development team and the product owner.",
  structure: "The answer first, then the evidence, then the limits of the analysis.",
  blocks: [
    { h2: "Summary" },
    { p: m`The ${bugs.length} defects in TaskFlow 1.0.0 fall into five causes. Two of them, input rules and list state, account for four defects. The most serious defect, BUG-004, comes from list state and appears only when a filter is active.` },
    { p: "The main recommendation is to repeat every list action with a filter active. The basic delete test (TC-022) passed on 1.0.0. Only the filtered version of the same test (TC-024) found the problem." },
    { h2: "Defects by severity" },
    { table: { head: ["Severity", "Number", "Defects"], rows: (["Critical", "Major", "Minor"] as const).map((s) => {
      const found = bugs.filter((b) => b.severity === s);
      return [s, String(found.length), found.map((b) => b.id).join(", ")];
    }) } },
    { h2: "Defects by cause" },
    { table: { head: ["Cause", "Number", "Defects", "Suggested check"], rows: causes.map(([cause, ids, check]) => [cause, String(ids.length), ids.join(", "), check]) } },
    { h2: "Why the basic tests were not enough" },
    { p: "Adding a valid task, deleting a task from the full list and searching with the exact letter case all work in 1.0.0. Most of the defects appear only with a boundary value, a blank value or a combination of two features." },
    { h2: "Limits of this report" },
    { ul: ["The defects were placed in the demo on purpose. Their distribution says nothing about real projects.", "The automated tests ran only in Chromium.", "The manual keyboard, screen reader and visual tests are tracked separately. See the [execution report](/qa-testing/execution-report) for their current status."] },
  ],
};

export const apiReference: Doc = {
  ...base,
  slug: "api-reference",
  docNo: "TF-API-001",
  kind: "API documentation",
  title: "TaskFlow store reference",
  purpose: "Document the functions that read and change TaskFlow data, so a developer can use them without reading the source.",
  audience: "Developers who know TypeScript.",
  structure: "One entry for each function with its behaviour, return value and an example where it helps. Limits are stated next to the function they affect.",
  blocks: [
    { p: "TaskFlow has no web API. Its data is handled by a TypeScript module in the browser, `src/taskflow/store.ts`. This reference covers its main functions." },
    { h2: "Types" },
    { code: 'type Status = "To do" | "In progress" | "Done";\ntype Priority = "High" | "Medium" | "Low";\n\ntype TaskInput = {\n  title: string;        // 3 to 80 characters\n  description: string;  // up to 300 characters, may be empty\n  projectId: string;\n  status: Status;\n  priority: Priority;\n  dueDate: string;      // YYYY-MM-DD\n};\n\ntype Task = TaskInput & { id: string };' },
    { h2: "Session" },
    { h3: "signIn(email, password)" },
    { p: "Signs in with the demo account. Returns `true` when the details match and `false` when they do not. The email address is not case-sensitive. The password is." },
    { code: 'if (!signIn(email, password)) {\n  showError("The email address or password is incorrect.");\n}' },
    { h3: "signOut()" },
    { p: "Ends the session. Tasks are kept. Returns nothing." },
    { h2: "Reading data" },
    { h3: "getState()" },
    { p: "Returns the current state: `build`, `user`, `tasks` and `nextId`. Treat the result as read-only." },
    { h3: "subscribe(listener)" },
    { p: "Calls `listener` after every change. Returns a function that removes the listener." },
    { code: "const stop = subscribe(() => render(getState()));\n// Later, when updates are no longer needed:\nstop();" },
    { h3: "filterTasks(tasks, filters, build)" },
    { p: "Returns the tasks that match every active filter, in their original order. An empty filter value matches everything." },
    { table: { head: ["Parameter", "Type", "Description"], rows: [
      ["`tasks`", "`Task[]`", "The tasks to filter. The array is not changed."],
      ["`filters`", "`Filters`", "`query`, `status`, `priority` and `projectId`."],
      ["`build`", "`Build`", "In 1.0.0 the search is case-sensitive. This is a seeded defect."],
    ] } },
    { h2: "Changing data" },
    { h3: "validateTask(input, build)" },
    { p: "Checks a task and returns an object with one message for each invalid field. An empty object means the task is valid." },
    { code: 'validateTask({ ...input, title: "ab" }, "1.1.0");\n// { title: "Use at least 3 characters." }' },
    { h3: "createTask(input)" },
    { p: "Adds a task, removes surrounding spaces from its text, and returns the new task with its ID." },
    { note: "This function does not validate its input. Call `validateTask` first." },
    { h3: "updateTask(id, input)" },
    { p: "Replaces all fields of one task. An unknown ID is ignored without an error." },
    { h3: "deleteTask(id)" },
    { p: "Removes one task. An unknown ID is ignored without an error." },
    { h3: "resetData()" },
    { p: "Restores the nine sample tasks and removes all others. The user stays signed in." },
  ],
};
