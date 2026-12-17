export type Bug = {
  id: string;
  title: string;
  severity: "Critical" | "Major" | "Minor";
  priority: "High" | "Medium" | "Low";
  req: string;
  testCase: string;
  pre: string;
  steps: string[];
  expected: string;
  actual: string;
  impact: string;
  fix: string;
};

/** Seeded on purpose in TaskFlow 1.0.0 so the reports can be reproduced. */
export const bugs: Bug[] = [
  { id: "BUG-001", title: "A title made only of spaces is accepted", severity: "Major", priority: "High", req: "FR-05", testCase: "TC-013", pre: "Signed in. Tasks page open.", steps: ["Select Add task.", "Type five spaces in Title.", "Choose a project and a due date.", "Select Add task."], expected: "“Enter a title.” appears and nothing is saved.", actual: "The task is saved with a blank title.", impact: "Users get rows they cannot identify, search for or name in a deletion prompt.", fix: "Remove surrounding spaces before checking the length." },
  { id: "BUG-002", title: "Search does not find titles in a different letter case", severity: "Major", priority: "Medium", req: "FR-08", testCase: "TC-026", pre: "Signed in. Tasks page open.", steps: ["Type “review” in Search by title."], expected: "Both tasks that start with “Review” are listed.", actual: "“No tasks found” is shown.", impact: "Users may think a task does not exist and create it again.", fix: "Compare the search text and titles in lowercase." },
  { id: "BUG-003", title: "An 81-character title is accepted", severity: "Minor", priority: "Medium", req: "FR-05", testCase: "TC-017", pre: "Signed in. Tasks page open.", steps: ["Select Add task.", "Enter a title of exactly 81 characters.", "Choose a project and a due date.", "Select Add task."], expected: "“Use 80 characters or fewer.” appears and nothing is saved.", actual: "The task is saved.", impact: "The limit differs from the specification by one character.", fix: "Correct the upper limit in the validation rule." },
  { id: "BUG-004", title: "Deleting from a filtered list removes a different task", severity: "Critical", priority: "High", req: "FR-07", testCase: "TC-024", pre: "Signed in. Tasks page open.", steps: ["Search for “refund”.", "Select Delete on the only result.", "Select Delete task to confirm.", "Clear the filters."], expected: "“Review refund policy wording” is removed.", actual: "“Review homepage copy” is removed. The refund task is still listed.", impact: "Users lose data they did not choose to delete, and the action cannot be undone.", fix: "Select the task from the filtered list instead of the full list." },
  { id: "BUG-005", title: "Clear filters leaves the priority filter active", severity: "Minor", priority: "Medium", req: "FR-09", testCase: "TC-029", pre: "Signed in. Tasks page open.", steps: ["Search for “draft”, then choose To do and High.", "Select Clear filters."], expected: "All filters are reset and nine tasks are listed.", actual: "Priority stays on High, so only four tasks are listed.", impact: "The list looks incomplete after the user has cleared it.", fix: "Reset every filter, including priority." },
  { id: "BUG-006", title: "Validation errors are not linked to their fields", severity: "Major", priority: "Medium", req: "NFR-01", testCase: "TC-032", pre: "Signed in. Add task form open.", steps: ["Select Add task without filling in the form.", "Inspect the Title field in the accessibility tree."], expected: "The field is marked invalid and is described by its error message.", actual: "The message is visible, but the field has no invalid state and no description.", impact: "Screen reader users are not told which field is wrong or why.", fix: "Add aria-invalid and aria-describedby to fields with an error." },
  { id: "BUG-007", title: "The overdue count includes completed tasks", severity: "Minor", priority: "Medium", req: "FR-03", testCase: "TC-008", pre: "Signed in. Sample data loaded.", steps: ["Open the dashboard.", "Read the Overdue count.", "Open Tasks and count the rows marked Overdue."], expected: "The dashboard shows 2.", actual: "The dashboard shows 5.", impact: "The dashboard suggests more late work than there is.", fix: "Exclude tasks with the status Done." },
];
