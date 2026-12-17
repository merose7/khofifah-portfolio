// Takes the screenshots for the user manual and the image used when the site is shared.
import { mkdir } from "node:fs/promises";
import { withServer } from "./lib.mjs";

const shareStyles = `
  .side, .topbar, .skip, .foot, .hero .row, .wrap > :not(.hero) { display: none !important }
  .shell { display: block }
  .wrap { padding: 90px 80px; max-width: none }
  .hero { max-width: none; gap: 28px }
  .hero h1 { font-size: 92px }
  .hero .role { font-size: 34px }
  .hero .intro { font-size: 27px; max-width: 34em }
`;

await mkdir("public/screens", { recursive: true });
await withServer(async (page, url) => {
  const shot = (name) => page.screenshot({ path: `public/screens/${name}.png` });
  await page.goto(`${url}/demo/taskflow`);
  await page.getByRole("heading", { name: "Sign in" }).waitFor();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await shot("login");
  await page.getByLabel("Email address").fill("demo@taskflow.example");
  await page.getByLabel("Password").fill("Demo-pass-1");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("heading", { name: "Dashboard" }).waitFor();
  await shot("dashboard");
  await page.getByRole("link", { name: "Tasks", exact: true }).click();
  await page.getByTestId("task-row").first().waitFor();
  await shot("tasks");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.getByRole("dialog").waitFor();
  await shot("add-task");

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(url);
  await page.addStyleTag({ content: shareStyles });
  await page.screenshot({ path: "public/og.png" });
}, { viewport: { width: 1280, height: 720 }, colorScheme: "light" });
console.log("Screenshots saved");
