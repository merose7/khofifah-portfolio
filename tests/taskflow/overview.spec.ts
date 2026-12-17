import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers";

test("TC-007 status counts match the task list", async ({ app, page }) => {
  await app.openSignedIn();
  const counts: Record<string, number> = {};
  for (const status of ["To do", "In progress", "Done"]) {
    counts[status] = Number(await page.getByTestId(`count-${status}`).getByRole("definition").textContent());
  }
  await app.goTo("Tasks");
  for (const [status, count] of Object.entries(counts)) {
    await page.getByLabel("Filter by status").selectOption(status);
    await expect(app.rows).toHaveCount(count);
  }
});

test("TC-008 overdue count ignores completed tasks", async ({ app, page }) => {
  await app.openSignedIn();
  await expect(page.getByTestId("count-Overdue").getByRole("definition")).toHaveText("2");
});

test("TC-009 project list shows progress", async ({ app, page }) => {
  await app.openSignedIn();
  await app.goTo("Projects");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Website refresh", "Mobile onboarding", "Support handbook"]);
  await expect(page.getByText("1 of 3 tasks done")).toHaveCount(3);
});

test("TC-010 open the tasks of one project", async ({ app, page }) => {
  await app.openSignedIn();
  await app.goTo("Projects");
  await page.getByRole("link", { name: "View tasks for Mobile onboarding" }).click();
  await expect(app.rows).toHaveCount(3);
  for (const row of await app.rows.all()) await expect(row).toContainText("Mobile onboarding");
});

test("TC-033 automated accessibility scan", async ({ app, page }) => {
  await app.openSignedIn();
  for (const name of ["Dashboard", "Projects", "Tasks"] as const) {
    await app.goTo(name);
    if (name === "Tasks") await expect(app.rows).toHaveCount(9);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
  }
});

test("TC-034 no page overflow at 360 pixels", async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await app.openSignedIn();
  for (const name of ["Dashboard", "Projects", "Tasks"] as const) {
    await app.goTo(name);
    if (name === "Tasks") await expect(app.rows).toHaveCount(9);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});
