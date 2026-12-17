/**
 * Results of manual tests. Add an entry only after running the test, for example:
 * { id: "TC-036", build: "1.1.0", status: "Passed", actual: "What you saw.", tester: "Your name", date: "10 January 2027" }
 */
export type ManualResult = { id: string; build: "1.0.0" | "1.1.0"; status: "Passed" | "Failed"; actual: string; tester: string; date: string };
export const manualResults: ManualResult[] = [];
