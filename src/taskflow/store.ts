/**
 * TaskFlow data store. Everything lives in sessionStorage: there is no server,
 * and authentication is a mock. `build` selects which behaviour is active:
 *
 *   1.0.0  contains seven seeded defects (search for "BUG-")
 *   1.1.0  contains the fixes
 */
import { m } from "@/lib/i18n";

export const BUILDS = ["1.0.0", "1.1.0"] as const;
export type Build = (typeof BUILDS)[number];

export const STATUSES = ["To do", "In progress", "Done"] as const;
export const PRIORITIES = ["High", "Medium", "Low"] as const;
export type Status = (typeof STATUSES)[number];
export type Priority = (typeof PRIORITIES)[number];

export type Project = { id: string; name: string; description: string };
export type Task = {
  id: string;
  title: string;
  description: string;
  projectId: string;
  status: Status;
  priority: Priority;
  /** Local calendar date, YYYY-MM-DD */
  dueDate: string;
};
export type TaskInput = Omit<Task, "id">;
export type Filters = { query: string; status: Status | ""; priority: Priority | ""; projectId: string };
export type TaskErrors = Partial<Record<keyof TaskInput, string>>;
export type State = { build: Build; user: string | null; tasks: Task[]; nextId: number };

export const DEMO_USER = { email: "demo@taskflow.example", password: "Demo-pass-1" };
export const NO_FILTERS: Filters = { query: "", status: "", priority: "", projectId: "" };
export const TITLE_MIN = 3;
export const TITLE_MAX = 80;
export const DESCRIPTION_MAX = 300;

export const projects: Project[] = [
  { id: "PRJ-1", name: "Website refresh", description: "Update the public pages and their content." },
  { id: "PRJ-2", name: "Mobile onboarding", description: "Simplify the first-run steps for new users." },
  { id: "PRJ-3", name: "Support handbook", description: "Write answers to common support questions." },
];

export function dateFromToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

function seedTasks(): Task[] {
  const rows: [string, string, Status, Priority, number][] = [
    ["Review homepage copy", "PRJ-1", "In progress", "High", 2],
    ["Replace outdated team photos", "PRJ-1", "To do", "Low", 9],
    ["Check links in the footer", "PRJ-1", "Done", "Medium", -4],
    ["Draft welcome email", "PRJ-2", "To do", "High", -1],
    ["Test sign-up on small screens", "PRJ-2", "In progress", "Medium", 3],
    ["Remove duplicate address step", "PRJ-2", "Done", "High", -6],
    ["List common support questions", "PRJ-3", "Done", "Medium", -8],
    ["Write password reset article", "PRJ-3", "To do", "High", 5],
    ["Review refund policy wording", "PRJ-3", "To do", "Medium", -2],
  ];
  return rows.map(([title, projectId, status, priority, days], i) => ({
    id: `T-${101 + i}`,
    title,
    description: "",
    projectId,
    status,
    priority,
    dueDate: dateFromToday(days),
  }));
}

const KEY = "taskflow";
const freshState = (build: Build = "1.1.0"): State => ({ build, user: null, tasks: seedTasks(), nextId: 110 });

let state: State | null = null;
const listeners = new Set<() => void>();

function load(): State {
  const requested = new URLSearchParams(location.search).get("build") as Build | null;
  let saved: State | null = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    // Unreadable saved data is replaced with the sample data.
  }
  const next = saved ?? freshState();
  return requested && BUILDS.includes(requested) ? { ...next, build: requested } : next;
}

/** Returns the current state, reading it from sessionStorage on first use. */
export function getState(): State {
  if (!state) commit(load(), false);
  return state!;
}

function commit(next: State, notify = true) {
  state = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Without storage the demo still works until the page is reloaded.
  }
  if (notify) listeners.forEach((l) => l());
}

/** Registers a change listener and returns a function that removes it. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Signs in with the demo account. Returns false when the details do not match. */
export function signIn(email: string, password: string): boolean {
  const ok = email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password;
  if (ok) commit({ ...getState(), user: DEMO_USER.email });
  return ok;
}

export const signOut = () => commit({ ...getState(), user: null });

/** Switches between demo builds and restores the sample data. */
export const setBuild = (build: Build) => commit({ ...freshState(build), user: getState().user });

/** Restores the sample tasks and keeps the current session. */
export const resetData = () => setBuild(getState().build);

/** Checks a task against the rules in FR-05. An empty object means it is valid. */
export function validateTask(input: TaskInput, build: Build): TaskErrors {
  const errors: TaskErrors = {};
  // BUG-001 (1.0.0): the title is measured before surrounding spaces are removed.
  const title = build === "1.0.0" ? input.title : input.title.trim();
  // BUG-003 (1.0.0): the upper limit is off by one, so 81 characters are accepted.
  const max = build === "1.0.0" ? TITLE_MAX + 1 : TITLE_MAX;
  if (!title) errors.title = "Enter a title.";
  else if (title.length < TITLE_MIN) errors.title = m`Use at least ${TITLE_MIN} characters.`;
  else if (title.length > max) errors.title = m`Use ${TITLE_MAX} characters or fewer.`;
  if (!input.projectId) errors.projectId = "Choose a project.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)) errors.dueDate = "Enter a due date.";
  if (input.description.length > DESCRIPTION_MAX) errors.description = m`Use ${DESCRIPTION_MAX} characters or fewer.`;
  return errors;
}

const clean = (input: TaskInput): TaskInput => ({ ...input, title: input.title.trim(), description: input.description.trim() });

/** Adds a task and returns it. Call validateTask first. */
export function createTask(input: TaskInput): Task {
  const s = getState();
  const task = { id: `T-${s.nextId}`, ...clean(input) };
  commit({ ...s, tasks: [...s.tasks, task], nextId: s.nextId + 1 });
  return task;
}

/** Replaces the fields of one task. Unknown IDs are ignored. */
export function updateTask(id: string, input: TaskInput): void {
  const s = getState();
  commit({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { id, ...clean(input) } : t)) });
}

/** Removes one task. Unknown IDs are ignored. */
export function deleteTask(id: string): void {
  const s = getState();
  commit({ ...s, tasks: s.tasks.filter((t) => t.id !== id) });
}

/** Returns the tasks that match every active filter. */
export function filterTasks(tasks: Task[], f: Filters, build: Build): Task[] {
  // BUG-002 (1.0.0): the search compares text with its original letter case.
  const fold = (s: string) => (build === "1.0.0" ? s : s.toLowerCase());
  const query = fold(f.query.trim());
  return tasks.filter(
    (t) =>
      (!query || fold(t.title).includes(query)) &&
      (!f.status || t.status === f.status) &&
      (!f.priority || t.priority === f.priority) &&
      (!f.projectId || t.projectId === f.projectId),
  );
}

/** Chooses the task to delete for a given visible row. */
export function taskToDelete(all: Task[], visible: Task[], row: number, build: Build): Task {
  // BUG-004 (1.0.0): the row number of the filtered list is applied to the full list.
  return build === "1.0.0" ? all[row] : visible[row];
}

/** Returns the filters after "Clear filters" is used. */
export function clearFilters(current: Filters, build: Build): Filters {
  // BUG-005 (1.0.0): the priority filter is left active.
  return build === "1.0.0" ? { ...NO_FILTERS, priority: current.priority } : NO_FILTERS;
}

/** Counts tasks whose due date has passed. */
export function countOverdue(tasks: Task[], build: Build): number {
  const today = dateFromToday(0);
  // BUG-007 (1.0.0): completed tasks are counted as overdue.
  return tasks.filter((t) => t.dueDate < today && (build === "1.0.0" || t.status !== "Done")).length;
}
