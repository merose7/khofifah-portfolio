import { expect, test } from "./helpers";

test.describe("add a task", () => {
  test.beforeEach(async ({ app }) => {
    await app.openForm();
  });

  test("TC-012 add a valid task", async ({ app }) => {
    await app.addTask("Prepare release checklist");
    await expect(app.form).toBeHidden();
    await expect(app.row("Prepare release checklist")).toBeVisible();
    await expect(app.rows).toHaveCount(10);
  });

  test("TC-013 reject a title made only of spaces", async ({ app }) => {
    await app.addTask("     ");
    await app.expectRejected("Enter a title.");
  });

  test("TC-014 reject a 2-character title", async ({ app }) => {
    await app.addTask("ab");
    await app.expectRejected("Use at least 3 characters.");
  });

  for (const [id, length] of [["TC-015", 3], ["TC-016", 80]] as const) {
    test(`${id} accept a ${length}-character title`, async ({ app }) => {
      await app.addTask("x".repeat(length));
      await expect(app.form).toBeHidden();
      await expect(app.rows).toHaveCount(10);
    });
  }

  test("TC-017 reject an 81-character title", async ({ app }) => {
    await app.addTask("x".repeat(81));
    await app.expectRejected("Use 80 characters or fewer.");
  });

  test("TC-018 require a project and due date", async ({ app }) => {
    await app.form.getByLabel("Title").fill("Prepare release checklist");
    await app.form.getByRole("button", { name: "Add task" }).click();
    await expect(app.form.getByText("Choose a project.")).toBeVisible();
    await app.expectRejected("Enter a due date.");
  });

  test("TC-019 cancel adding a task", async ({ app }) => {
    await app.form.getByLabel("Title").fill("Should not be saved");
    await app.form.getByRole("button", { name: "Cancel" }).click();
    await expect(app.form).toBeHidden();
    await expect(app.rows).toHaveCount(9);
  });

  test("TC-032 link validation errors to their fields", async ({ app }) => {
    await app.form.getByRole("button", { name: "Add task" }).click();
    const title = app.form.getByLabel("Title");
    await expect(app.form.getByText("Enter a title.")).toBeVisible();
    await expect(title).toHaveAttribute("aria-invalid", "true");
    await expect(title).toHaveAccessibleDescription("Enter a title.");
  });

  test("TC-035 keep changes after a reload", async ({ app, page }) => {
    await app.addTask("Keep me after reload");
    await expect(app.rows).toHaveCount(10);
    await page.reload();
    await expect(app.row("Keep me after reload")).toBeVisible();
  });
});

test.describe("change a task", () => {
  test.beforeEach(async ({ app }) => {
    await app.openTasks();
  });

  test("TC-020 edit a task", async ({ app, page }) => {
    await page.getByRole("button", { name: "Edit Draft welcome email" }).click();
    await app.form.getByLabel("Title").fill("Draft welcome email v2");
    await app.form.getByLabel("Status").selectOption("Done");
    await app.form.getByRole("button", { name: "Save task" }).click();
    await expect(app.row("Draft welcome email v2")).toContainText("Done");
  });

  test("TC-021 reject an empty title when editing", async ({ app, page }) => {
    await page.getByRole("button", { name: "Edit Draft welcome email" }).click();
    await app.form.getByLabel("Title").fill("");
    await app.form.getByRole("button", { name: "Save task" }).click();
    await app.expectRejected("Enter a title.");
    await expect(app.row("Draft welcome email")).toBeVisible();
  });

  test("TC-022 delete a task after confirming", async ({ app }) => {
    await app.confirmDelete("Draft welcome email");
    await expect(app.rows).toHaveCount(8);
    await expect(app.row("Draft welcome email")).toHaveCount(0);
  });

  test("TC-023 cancel a deletion", async ({ app, page }) => {
    await page.getByRole("button", { name: "Delete Draft welcome email" }).click();
    await page.getByRole("dialog", { name: "Delete task" }).getByRole("button", { name: "Cancel" }).click();
    await expect(app.row("Draft welcome email")).toBeVisible();
  });

  test("TC-024 delete the correct task from a filtered list", async ({ app, page }) => {
    await app.search.fill("refund");
    await expect(app.rows).toHaveCount(1);
    await app.confirmDelete("Review refund policy wording");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(app.rows).toHaveCount(8);
    await expect(app.row("Review refund policy wording")).toHaveCount(0);
  });
});

test.describe("find a task", () => {
  test.beforeEach(async ({ app }) => {
    await app.openTasks();
  });

  test("TC-025 search by part of a title", async ({ app }) => {
    await app.search.fill("support");
    await expect(app.rows).toHaveCount(1);
    await expect(app.row("List common support questions")).toBeVisible();
  });

  test("TC-026 search ignores letter case", async ({ app }) => {
    await app.search.fill("review");
    await expect(app.rows).toHaveCount(2);
  });

  test("TC-027 filter by status", async ({ app, page }) => {
    await page.getByLabel("Filter by status").selectOption("In progress");
    await expect(app.rows).toHaveCount(2);
    for (const row of await app.rows.all()) await expect(row).toContainText("In progress");
  });

  test("TC-028 combine status and priority filters", async ({ app, page }) => {
    await page.getByLabel("Filter by status").selectOption("To do");
    await page.getByLabel("Filter by priority").selectOption("High");
    await expect(app.rows).toHaveCount(2);
    for (const row of await app.rows.all()) await expect(row).toContainText(/To do.*High/);
  });

  test("TC-029 clear filters resets everything", async ({ app, page }) => {
    await app.search.fill("draft");
    await page.getByLabel("Filter by status").selectOption("To do");
    await page.getByLabel("Filter by priority").selectOption("High");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByLabel("Filter by priority")).toHaveValue("");
    await expect(app.search).toHaveValue("");
    await expect(app.rows).toHaveCount(9);
  });

  test("TC-030 show an empty state", async ({ app, page }) => {
    await app.search.fill("zzz");
    await expect(page.getByRole("heading", { name: "No tasks found" })).toBeVisible();
    await expect(page.getByText("Change the search text or clear the filters.")).toBeVisible();
  });
});

test("TC-031 recover from a loading error", async ({ app, page }) => {
  await app.openSignedIn();
  await app.open("/tasks", "&simulate=error");
  await expect(page.getByRole("heading", { name: "Tasks could not be loaded" })).toBeVisible();
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(app.rows).toHaveCount(9);
});
