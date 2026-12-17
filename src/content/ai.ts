/** Worked example: ideas produced by an AI tool (Claude) for FR-05, with a decision for each. */
export type Idea = { idea: string; decision: "Kept" | "Rejected" | "Question"; reason: string; cases: string[] };

export const prompt =
  "Here is a requirement for a fictional task manager: “A user can add a task. The title is required and must contain 3 to 80 characters after surrounding spaces are removed. A project and due date are required. The description is optional, up to 300 characters.” Suggest test ideas, including unusual input. Do not assume rules that are not stated.";

export const ideas: Idea[] = [
  { idea: "Submit the form with an empty title.", decision: "Kept", reason: "The title is required.", cases: ["TC-021", "TC-032"] },
  { idea: "Enter a title made only of spaces.", decision: "Kept", reason: "Spaces are removed first, so this title is empty.", cases: ["TC-013"] },
  { idea: "Use titles of 2, 3, 80 and 81 characters.", decision: "Kept", reason: "These are the values on both sides of each limit.", cases: ["TC-014", "TC-015", "TC-016", "TC-017"] },
  { idea: "Leave the project and due date empty.", decision: "Kept", reason: "Both are required.", cases: ["TC-018"] },
  { idea: "A title of 255 characters should be accepted.", decision: "Rejected", reason: "Wrong. The limit is 80. A limit of 255 is common elsewhere, but not in this requirement.", cases: [] },
  { idea: "A due date in the past should be rejected.", decision: "Rejected", reason: "Wrong. The data dictionary allows past dates, for example to record late work.", cases: [] },
  { idea: "A second task with the same title should be rejected.", decision: "Question", reason: "The requirement does not mention duplicates. This is a question for the product owner, not a defect.", cases: [] },
  { idea: "Count an emoji as one character.", decision: "Question", reason: "The requirement does not say how characters are counted.", cases: [] },
  { idea: "Enter HTML tags in the title and check that they appear as plain text.", decision: "Kept", reason: "Useful for exploratory testing. No test case exists yet.", cases: [] },
];

export const uses = [
  { task: "First list of test scenarios", help: "Suggests many situations in a short time.", check: "Compare each one with the requirement." },
  { task: "Edge cases", help: "Reminds the tester of limits and unusual input.", check: "Remove ideas that assume unstated rules." },
  { task: "Bug report wording", help: "Makes steps shorter and clearer.", check: "Repeat the steps exactly as written." },
  { task: "Test log summary", help: "Groups similar failures.", check: "Open the original log for each group." },
  { task: "Documentation consistency", help: "Finds different terms for the same thing.", check: "Confirm the correct term with the product." },
  { task: "Regression suggestions", help: "Names functions related to a change.", check: "Decide by risk, not by the length of the list." },
  { task: "Exploratory testing", help: "Offers questions to start a session.", check: "Follow what the product shows, not the list." },
];
