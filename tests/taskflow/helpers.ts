import { test as base, expect as baseExpect, type Locator, type Page } from "@playwright/test";

// Generous timeout: a busy machine can take several seconds to open a page.
export const expect = baseExpect.configure({ timeout: 10_000 });

const BASE = "/demo/taskflow";

/** A date relative to today in the local YYYY-MM-DD format used by date inputs. */
export function inDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

export class TaskFlow {
  readonly rows: Locator;
  readonly search: Locator;

  constructor(readonly page: Page, readonly build: string) {
    this.rows = page.getByTestId("task-row");
    this.search = page.getByLabel("Search by title");
  }

  open(path = "", query = "") {
    return this.page.goto(`${BASE}${path}?build=${this.build}${query}`);
  }

  async signIn(email = "demo@taskflow.example", password = "Demo-pass-1") {
    await this.page.getByLabel("Email address").fill(email);
    await this.page.getByLabel("Password").fill(password);
    await this.page.getByRole("button", { name: "Sign in" }).click();
  }

  async openSignedIn() {
    await this.open();
    await this.signIn();
    await expect(this.heading("Dashboard")).toBeVisible();
  }

  heading(name: string) {
    return this.page.getByRole("heading", { level: 1, name });
  }

  async goTo(name: "Dashboard" | "Projects" | "Tasks") {
    await this.page.getByRole("navigation", { name: "TaskFlow" }).getByRole("link", { name }).click();
    await expect(this.heading(name)).toBeVisible();
  }

  async openTasks() {
    await this.openSignedIn();
    await this.goTo("Tasks");
    await expect(this.rows).toHaveCount(9);
  }

  row(title: string) {
    return this.rows.filter({ hasText: title });
  }

  get form() {
    return this.page.getByRole("dialog", { name: /Add task|Edit task/ });
  }

  async openForm() {
    await this.openTasks();
    await this.page.getByRole("button", { name: "Add task" }).click();
    await expect(this.form).toBeVisible();
  }

  /** Fills the required fields and submits the form. */
  async addTask(title: string) {
    await this.form.getByLabel("Title").fill(title);
    await this.form.getByLabel("Project").selectOption({ label: "Website refresh" });
    await this.form.getByLabel("Due date").fill(inDays(7));
    await this.form.getByRole("button", { name: "Add task" }).click();
  }

  async expectRejected(message: string) {
    await expect(this.form.getByText(message)).toBeVisible();
    await this.form.getByRole("button", { name: "Cancel" }).click();
    await expect(this.rows).toHaveCount(9);
  }

  async confirmDelete(title: string) {
    await this.page.getByRole("button", { name: `Delete ${title}` }).click();
    await this.page.getByRole("dialog", { name: "Delete task" }).getByRole("button", { name: "Delete task" }).click();
  }
}

export const test = base.extend<{ app: TaskFlow }>({
  app: async ({ page }, provide, info) => {
    await provide(new TaskFlow(page, info.project.metadata.build));
  },
});
