import { expect, test } from "./helpers";

test("TC-001 sign in with valid details", async ({ app }) => {
  await app.open();
  await app.signIn();
  await expect(app.heading("Dashboard")).toBeVisible();
});

test("TC-002 sign in with a wrong password", async ({ app, page }) => {
  await app.open();
  await app.signIn("demo@taskflow.example", "wrong-password");
  await expect(page.getByText("The email address or password is incorrect.")).toBeVisible();
  await expect(app.heading("Sign in")).toBeVisible();
});

test("TC-003 sign in with both fields empty", async ({ app, page }) => {
  await app.open();
  await app.signIn("", "");
  await expect(page.getByText("Enter your email address.")).toBeVisible();
  await expect(page.getByText("Enter your password.")).toBeVisible();
});

test("TC-004 sign in with a malformed email address", async ({ app, page }) => {
  await app.open();
  await app.signIn("demo@taskflow", "any-password");
  await expect(page.getByText("Enter an email address in the format name@example.com.")).toBeVisible();
});

test("TC-005 open a protected page without a session", async ({ app }) => {
  await app.open("/tasks");
  await expect(app.heading("Sign in")).toBeVisible();
  await expect(app.rows).toHaveCount(0);
});

test("TC-006 sign out ends the session", async ({ app, page }) => {
  await app.openSignedIn();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(app.heading("Sign in")).toBeVisible();
  await app.open("/dashboard");
  await expect(app.heading("Sign in")).toBeVisible();
});

test("TC-011 main navigation opens each page", async ({ app, page }) => {
  await app.openSignedIn();
  for (const name of ["Projects", "Tasks", "Dashboard"] as const) {
    await app.goTo(name);
    const link = page.getByRole("navigation", { name: "TaskFlow" }).getByRole("link", { name });
    await expect(link).toHaveAttribute("aria-current", "page");
  }
});
