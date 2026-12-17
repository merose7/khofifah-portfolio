import { readFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages: [path: string, navLabel: string, heading: string][] = [
  ["/", "Home", "Khofifah Dharmasari"],
  ["/projects", "Projects", "Projects"],
  ["/skills", "Skills", "Skills"],
  ["/technical-writing", "Technical Writing", "Technical Writing"],
  ["/qa-testing", "QA & Testing", "QA & Testing"],
  ["/ai-assisted-qa", "AI-Assisted QA", "AI-Assisted QA"],
  ["/data-administration", "Data & Administration", "Data & Administration"],
  ["/documents", "Documents & Certifications", "Documents & Certifications"],
  ["/about", "About Me", "About me"],
  ["/contact", "Contact", "Contact"],
];

/** Opens the menu on small screens and returns the visible navigation. */
async function openNav(page: Page) {
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) {
    await menu.click();
    return page.getByRole("navigation", { name: "Mobile" });
  }
  return page.getByRole("navigation", { name: "Main" });
}

/** Finds every internal page by following links from the home page. */
async function crawl(page: Page) {
  const found = new Map<string, string>([["/", "start"]]);
  for (const [path] of found) {
    if (/\.(pdf|xlsx|png)$/.test(path)) continue;
    const html = await (await page.request.get(path)).text();
    for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]+)"/g)) {
      const target = href.replace(/[?#].*$/, "");
      if (target.startsWith("/") && !found.has(target)) found.set(target, path);
    }
  }
  return found;
}

test("all internal links and downloads exist", async ({ page }) => {
  const found = await crawl(page);
  expect(found.size).toBeGreaterThan(60);
  const broken: string[] = [];
  for (const [path, source] of found) {
    const response = await page.request.get(path);
    if (response.status() !== 200) broken.push(`${path} (linked from ${source}): ${response.status()}`);
  }
  expect(broken).toEqual([]);
});

test("links to a section on a page have a target", async ({ page }) => {
  const missing: string[] = [];
  for (const [path] of await crawl(page)) {
    if (/\.(pdf|xlsx|png)$/.test(path)) continue;
    const html = await (await page.request.get(path)).text();
    for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]*#[^"]+)"/g)) {
      const [target, id] = href.split("#");
      const body = target && target !== path ? await (await page.request.get(target)).text() : html;
      if (!body.includes(`id="${id}"`)) missing.push(`${path} -> ${href}`);
    }
  }
  expect(missing).toEqual([]);
});

test("every page has one heading, a title, a description and no errors or overflow", async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
  const titles = new Set<string>();
  const problems: string[] = [];
  const paths = [...(await crawl(page)).keys()].filter((p) => !/\.(pdf|xlsx|png)$/.test(p));
  for (const path of paths) {
    await page.goto(path, { waitUntil: "networkidle" });
    if ((await page.locator("h1").count()) !== 1) problems.push(`${path}: needs one h1`);
    if (!(await page.locator('meta[name="description"]').getAttribute("content"))) problems.push(`${path}: no description`);
    const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    if (width[0] > width[1]) problems.push(`${path}: overflows by ${width[0] - width[1]} pixels`);
    const title = await page.title();
    if (titles.has(title) && !path.startsWith("/demo")) problems.push(`${path}: repeated title`);
    titles.add(title);
  }
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`no automated accessibility violations in the ${colorScheme} theme`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found: string[] = [];
    for (const path of [...pages.map(([p]) => p), "/projects/taskflow-playwright", "/projects/portfolio-website", "/technical-writing/user-manual", "/technical-writing/uml-diagrams", "/technical-writing/api-reference", "/qa-testing/bug-reports", "/demo/taskflow", "/no-such-page"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
      found.push(...violations.map((v) => `${path}: ${v.id} at ${v.nodes[0].target}`));
    }
    expect(found).toEqual([]);
  });
}

test("the navigation opens every page and marks it", async ({ page }) => {
  await page.goto("/");
  for (const [path, label, heading] of [...pages.slice(1), pages[0]]) {
    await (await openNav(page)).getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect((await openNav(page)).getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
    const close = page.getByRole("button", { name: "Close menu" });
    if (await close.isVisible()) await close.click();
  }
});

test("the theme follows the system until the visitor chooses one", async ({ page }) => {
  const html = page.locator("html");
  const toggle = page.getByTestId("theme-toggle").filter({ visible: true });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAccessibleName("Switch to dark theme");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.goto("/demo/taskflow");
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("the saved theme is applied before the page is drawn", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("theme", "dark");
    new MutationObserver((_, o) => {
      if (document.body) {
        (window as unknown as { early: string }).early = document.documentElement.dataset.theme ?? "missing";
        o.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  expect(await page.evaluate(() => (window as unknown as { early: string }).early)).toBe("dark");
});

test("choosing a role filters the evidence list", async ({ page }) => {
  await page.goto("/");
  const ids = page.locator(".claims .id");
  await expect(ids).toHaveCount(10);
  await page.getByRole("button", { name: "Data Entry" }).click();
  await expect(ids).toHaveText(["C-06", "C-07"]);
  await page.getByRole("button", { name: "All roles" }).click();
  await expect(ids).toHaveCount(10);
});

test("projects can be searched and filtered", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(8);
  await page.getByLabel("Search projects").fill("excel");
  await expect(cards).toHaveCount(1);
  await page.getByRole("button", { name: "QA Automation" }).click();
  await expect(page.getByRole("heading", { name: "No projects found" })).toBeVisible();
  await page.getByRole("button", { name: "Show all projects" }).click();
  await expect(cards).toHaveCount(8);
  await page.getByRole("button", { name: "QA Automation" }).click();
  await expect(cards).toHaveCount(2);
  await cards.first().getByRole("link").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Playwright test suite for TaskFlow");
});

test("documents can be searched and downloaded", async ({ page }) => {
  await page.goto("/documents");
  await page.getByLabel("Search documents").fill("data dictionary");
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download TaskFlow data dictionary" }).click()]);
  expect((await readFile(await download.path())).subarray(0, 5).toString()).toBe("%PDF-");
  await page.getByLabel("Search documents").fill("nothing like this");
  await expect(page.getByRole("heading", { name: "No documents found" })).toBeVisible();
});

test("certificates without a file do not offer a download", async ({ page }) => {
  await page.goto("/documents");
  await page.getByLabel("Category").selectOption("Certifications");
  const item = page.getByRole("listitem").filter({ hasText: "Google IT Support" });
  await expect(item).toContainText("Certificate not added yet");
  await expect(item.getByRole("link")).toHaveCount(0);
});

test("the CV and workbook download as valid files", async ({ page }) => {
  await page.goto("/");
  const [cv] = await Promise.all([page.waitForEvent("download"), page.locator("main").getByRole("link", { name: "Download CV" }).click()]);
  expect((await readFile(await cv.path())).subarray(0, 5).toString()).toBe("%PDF-");
  await page.goto("/data-administration");
  const [book] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download workbook (XLSX)" }).click()]);
  expect((await readFile(await book.path())).subarray(0, 2).toString()).toBe("PK");
});

test("contact links have the correct destinations", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("link", { name: /@gmail\.com/ })).toHaveAttribute("href", "mailto:khofifahdharmasari7@gmail.com");
  await expect(page.getByRole("link", { name: /linkedin\.com/ })).toHaveAttribute("href", "https://www.linkedin.com/in/khofifah-dharmasari/");
});

test("the data checker cleans, filters and sorts records", async ({ page }) => {
  await page.goto("/data-administration");
  const rows = page.getByTestId("record-row");
  const summary = page.getByTestId("data-summary");
  await expect(summary).toContainText("Issues found23");
  await page.getByRole("button", { name: "After cleaning" }).click();
  await expect(summary).toContainText("Issues found12");
  await page.getByLabel("Show", { exact: true }).selectOption("Duplicate registration");
  await expect(rows).toHaveCount(2);
  await page.getByLabel("Show", { exact: true }).selectOption("");
  await page.getByRole("button", { name: "Full name" }).click();
  await expect(rows.first()).toContainText("Adam Novak");
  await page.getByRole("button", { name: "Full name" }).click();
  await expect(rows.first()).toContainText("Zahra Aulia");
});

test("the data entry form rejects a duplicate and accepts a valid record", async ({ page }) => {
  await page.goto("/data-administration");
  await page.getByText("Try adding a record").click();
  const form = page.getByRole("form", { name: "Add a record" });
  await form.getByLabel("Full name").fill("Test Person");
  await form.getByLabel("Email").fill("alya.ramadhan@example.com");
  await form.getByLabel("City").fill("Jakarta");
  await form.getByLabel("Course").selectOption("Excel Basics");
  await form.getByLabel("Registered on").fill("2025-04-01");
  await form.getByRole("button", { name: "Check and add" }).click();
  await expect(form.getByText("Same email and course as REG-001.")).toBeVisible();
  await form.getByLabel("Email").fill("test.person@example.com");
  await form.getByRole("button", { name: "Check and add" }).click();
  await expect(form.getByText("REG-031 was added to the table.")).toBeVisible();
  await expect(page.getByTestId("record-row")).toHaveCount(31);
});

test("test cases can be filtered by build and status", async ({ page }) => {
  await page.goto("/qa-testing");
  const items = page.locator("details");
  await expect(items).toHaveCount(38);
  await page.getByLabel("Status").selectOption("Failed");
  await expect(items).toHaveCount(7);
  await items.first().locator("summary").click();
  await expect(items.first()).toContainText("See BUG-007.");
  await page.getByLabel("Build", { exact: true }).selectOption("1.1.0");
  await expect(page.getByRole("heading", { name: "No test cases found" })).toBeVisible();
});

test("the introduction can be read in Indonesian", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("main").getByRole("button", { name: "Bahasa Indonesia" }).click();
  await expect(page.locator('.prose[lang="id"]')).toContainText("Saya lulusan Teknologi Informasi");
});

test("the keyboard can skip to the content and follow a link", async ({ page }) => {
  await page.goto("/skills");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const focused = page.locator("main :focus");
  await expect(focused).toBeVisible();
  expect(await focused.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page).not.toHaveURL(/\/skills$/);
});

test("an unknown address shows the not-found page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
});
