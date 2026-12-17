export type Requirement = { id: string; area: string; text: string };

export const requirements: Requirement[] = [
  { id: "FR-01", area: "Sign in", text: "A user signs in with an email address and password. Both fields are required, the email format is checked, and incorrect details show an error without saying which field is wrong." },
  { id: "FR-02", area: "Session and navigation", text: "Pages other than sign-in require a session. Without one, the user is sent to the sign-in page. Signing out ends the session. The main navigation opens each page and marks the current one." },
  { id: "FR-03", area: "Dashboard", text: "The dashboard shows the number of tasks in each status and the number of overdue tasks. A task is overdue when its due date has passed and its status is not Done." },
  { id: "FR-04", area: "Projects", text: "The project list shows each project with its completed and total tasks, and opens the task list filtered to that project." },
  { id: "FR-05", area: "Add task", text: "A user can add a task. The title is required and must contain 3 to 80 characters after surrounding spaces are removed. A project and due date are required. The description is optional, up to 300 characters." },
  { id: "FR-06", area: "Edit task", text: "A user can edit every field of a task except its ID. The rules in FR-05 apply." },
  { id: "FR-07", area: "Delete task", text: "A user can delete a task after confirming. Only the task named in the confirmation is removed." },
  { id: "FR-08", area: "Search", text: "A user can search tasks by part of the title. Letter case is ignored." },
  { id: "FR-09", area: "Filters", text: "A user can filter by status, priority and project. A task must match every active filter. Clear filters resets the search and all filters." },
  { id: "FR-10", area: "Page states", text: "The task list shows a clear message when nothing matches and when loading fails. A failed load can be retried." },
  { id: "NFR-01", area: "Accessibility", text: "All functions work with a keyboard. Fields have labels, and validation errors are programmatically linked to their fields." },
  { id: "NFR-02", area: "Layout", text: "Pages can be used at a width of 360 pixels without horizontal page scrolling, and look consistent in both themes." },
  { id: "NFR-03", area: "Data", text: "Changes are kept for the browser session and survive a page reload. No data leaves the browser." },
];
