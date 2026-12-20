import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const DARK = "rgb(14, 18, 22)";
const LIGHT = "rgb(255, 255, 255)";

const themeButton = (page: Page) => page.getByTestId("theme-toggle").filter({ visible: true });
const languageButton = (page: Page, code: "EN" | "ID") => page.getByTestId("language-toggle").filter({ visible: true }).getByRole("button", { name: new RegExp(`^${code},`) });
const background = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

/** Follows a menu link, so the page changes without a full reload. */
async function follow(page: Page, name: string) {
  const menu = page.getByRole("button", { name: /^(Open menu|Buka menu)$/ });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("navigation").getByRole("link", { name, exact: true }).filter({ visible: true }).click();
}

/** Collects script errors, including React hydration errors. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
  return errors;
}

async function allPages(page: Page) {
  const found = new Set(["/"]);
  for (const path of found) {
    const html = await (await page.request.get(path)).text();
    for (const [, href] of html.matchAll(/<a[^>]*\shref="(\/[^"?#]*)/g)) if (!/\.\w+$/.test(href)) found.add(href);
  }
  return [...found];
}

test("the theme can be switched both ways and survives a refresh and navigation", async ({ page }) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  expect(await background(page)).toBe(LIGHT);

  await themeButton(page).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await background(page)).toBe(DARK);
  await page.reload();
  expect(await background(page)).toBe(DARK);
  await follow(page, "Portfolio");
  await expect(page).toHaveURL("/portfolio");
  expect(await background(page)).toBe(DARK);
  await expect(themeButton(page)).toHaveAccessibleName("Switch to light theme");

  await themeButton(page).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await background(page)).toBe(LIGHT);
  await page.reload();
  expect(await background(page)).toBe(LIGHT);
  expect(errors).toEqual([]);
});

test("the theme follows a change of the system setting until one is chosen", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(themeButton(page)).toHaveAccessibleName("Switch to dark theme");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await themeButton(page).click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the language can be switched both ways and survives a refresh and navigation", async ({ page }) => {
  const errors = watchErrors(page);
  const html = page.locator("html");
  const h1 = page.getByRole("heading", { level: 1 });
  await page.goto("/skills");
  await languageButton(page, "ID").click();
  await expect(h1).toHaveText("Keahlian");
  await expect(html).toHaveAttribute("lang", "id");
  await expect(page).toHaveTitle("Keahlian | Khofifah Dharmasari");
  await expect(page).toHaveURL("/skills");

  await page.reload();
  await expect(h1).toHaveText("Keahlian");
  await expect(languageButton(page, "ID")).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveTitle("Keahlian | Khofifah Dharmasari");
  await follow(page, "Kontak");
  await expect(page).toHaveURL("/contact");
  await expect(h1).toHaveText("Kontak");
  await expect(page).toHaveTitle("Kontak | Khofifah Dharmasari");

  await languageButton(page, "EN").focus();
  await page.keyboard.press("Enter");
  await expect(h1).toHaveText("Contact");
  await expect(html).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Contact | Khofifah Dharmasari");
  await page.reload();
  await expect(h1).toHaveText("Contact");
  expect(errors).toEqual([]);
});

test("switching the language keeps the project page", async ({ page }) => {
  await page.goto("/projects/taskflow-playwright");
  await languageButton(page, "ID").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rangkaian pengujian Playwright untuk TaskFlow");
  await expect(page.getByRole("heading", { name: "Pelajaran yang didapat" })).toBeVisible();
  await expect(page).toHaveURL("/projects/taskflow-playwright");
  await languageButton(page, "EN").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Playwright test suite for TaskFlow");
});

test("switching the language keeps filters and search text", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.getByRole("article");
  await page.getByRole("button", { name: "QA Automation" }).click();
  await page.getByLabel("Search projects").fill("suite");
  await expect(cards).toHaveCount(1);
  await languageButton(page, "ID").click();
  await expect(page.getByRole("button", { name: "Otomatisasi QA" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByLabel("Cari proyek")).toHaveValue("suite");
  await expect(cards).toHaveCount(1);
  await page.getByLabel("Cari proyek").fill("pengujian situs");
  await expect(cards).toHaveCount(1);
  await page.getByLabel("Cari proyek").fill("tidak ada yang seperti ini");
  await expect(page.getByRole("heading", { name: "Proyek tidak ditemukan" })).toBeVisible();
  await page.getByRole("button", { name: "Tampilkan semua proyek" }).click();
  await expect(cards).toHaveCount(8);
});

test("messages of the data checker and the demo are translated", async ({ page }) => {
  await page.goto("/data-administration");
  await page.getByText("Try adding a record").click();
  await page.getByRole("button", { name: "Check and add" }).click();
  await expect(page.getByText("Full name is empty.")).toBeVisible();
  await languageButton(page, "ID").click();
  await expect(page.getByText("Nama lengkap kosong.")).toBeVisible();

  await page.goto("/demo/taskflow");
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page.getByText("Masukkan alamat email Anda.")).toBeVisible();
  await page.getByLabel("Alamat email").fill("demo@taskflow.example");
  await page.getByLabel("Kata sandi").fill("Demo-pass-1");
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page.getByRole("heading", { name: "Dasbor" })).toBeVisible();
  await page.getByRole("link", { name: "Tugas", exact: true }).click();
  await page.getByRole("button", { name: "Tambah tugas" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Tambah tugas" }).click();
  await expect(page.getByLabel("Judul", { exact: true })).toHaveAccessibleDescription("Masukkan judul.");
});

test("a saved language is shown without a flash of English", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("language", "id");
    const seen: string[] = ((window as unknown as { seen: string[] }).seen = []);
    const look = () => {
      const h1 = document.querySelector("h1");
      if (h1 && getComputedStyle(h1).visibility === "visible" && !seen.includes(h1.textContent)) seen.push(h1.textContent);
      requestAnimationFrame(look);
    };
    look();
  });
  await page.goto("/skills");
  await expect(page.getByRole("heading", { name: "Keahlian", level: 1 })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { seen: string[] }).seen)).toEqual(["Keahlian"]);
});

/** Names, sample data and technical terms that are the same in both languages. */
const SAME = [
  /^(Khofifah Dharmasari|TaskFlow|LinkedIn|Curriculum vitae|Telkom University.*|PT .+|Riset Prima Asia|Gamelab Indonesia.*|Bahasa Indonesia)$/,
  /^(Microsoft|Google|Visual Studio Code|Playwright Test|Claude Code)/,
  /^(QA Manual|Manual QA Tester|Technical Writer|Junior Business Analyst|Product owner|UI|Build 1\.[01]\.0)$/,
  /^(Draft welcome email|Review refund policy wording|Mobile onboarding|Website refresh|Support handbook)$/,
  /^(linkedin\.com|demo@|REG-|TF-|\?simulate)/,
  /^\w+\(.*\)$/,
];

test("every page is translated, without errors or overflow", async ({ page }) => {
  test.setTimeout(240_000);
  const errors = watchErrors(page);
  const problems: string[] = [];
  const texts = () => page.evaluate(() => {
    const found = new Set<string>();
    const skip = "code, pre, [lang=en], [data-testid=record-row], .chips button[lang], script, style";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement!;
      if (!parent.closest(skip)) found.add(walker.currentNode.textContent!.trim());
    }
    document.querySelectorAll("[aria-label], [placeholder], [alt]").forEach((e) => ["aria-label", "placeholder", "alt"].forEach((a) => e.getAttribute(a) && !e.closest(".lang") && found.add(e.getAttribute(a)!)));
    return [...found];
  });
  for (const path of [...(await allPages(page)), "/no-such-page"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.evaluate(() => { document.documentElement.lang = "en"; });
    await page.waitForTimeout(50);
    const english = new Set(await texts());
    await page.evaluate(() => { document.documentElement.lang = "id"; });
    await page.waitForTimeout(50);
    const same = (await texts()).filter((t) => english.has(t) && /[a-z]{2,}[^a-z]+[a-z]{2,}/i.test(t) && !SAME.some((r) => r.test(t)));
    problems.push(...same.map((t) => `${path}: not translated: ${t}`));
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) problems.push(`${path}: overflows by ${over} pixels`);
  }
  expect(problems).toEqual([]);
  expect(errors.filter((e) => !e.includes("404"))).toEqual([]);
});

test("no automated accessibility violations in Indonesian", async ({ page }) => {
  test.setTimeout(180_000);
  await page.addInitScript(() => localStorage.setItem("language", "id"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  const found: string[] = [];
  for (const path of ["/", "/portfolio", "/resume", "/giving-back", "/projects", "/qa-testing", "/data-administration", "/about", "/technical-writing/uml-diagrams", "/demo/taskflow"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
    found.push(...violations.map((v) => `${path}: ${v.id} at ${v.nodes[0].target}`));
  }
  expect(found).toEqual([]);
});
