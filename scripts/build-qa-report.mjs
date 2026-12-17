// Writes docs/PORTFOLIO_QA_REPORT.md from the recorded results. Runs after collect-results.mjs.
import { readFile, writeFile } from "node:fs/promises";

const { site, taskflow } = JSON.parse(await readFile("src/content/generated/results.json", "utf8"));
const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
const passed = (list) => list.filter((t) => t.status === "Passed").length;
const rows = [
  ...Object.entries(site).map(([name, r]) => [`Website, ${name}`, day(r.runAt), passed(r.tests), r.tests.length]),
  ...Object.entries(taskflow).map(([build, r]) => [`TaskFlow ${build}`, day(r.runAt), passed(Object.values(r.results)), Object.keys(r.results).length]),
];
const titles = [...new Set(Object.values(site).flatMap((r) => r.tests.map((t) => t.title)))];
const status = (name, title) => site[name]?.tests.find((t) => t.title === title)?.status ?? "Not executed yet";
const failures = Object.entries(site).flatMap(([name, r]) => r.tests.filter((t) => t.status === "Failed").map((t) => `- **${t.title}** (${name})\n\n  \`\`\`text\n  ${(t.error ?? "").replaceAll("\n", "\n  ")}\n  \`\`\`${t.screenshot ? `\n\n  ![Screenshot](${t.screenshot})` : ""}`));

await writeFile("docs/PORTFOLIO_QA_REPORT.md", `# Portfolio QA report

The results below are generated from the Playwright report. Do not edit them by hand. To update this file, see "Test" in the README.

## Results

| Suite | Run on | Passed | Tests |
|---|---|---|---|
${rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}

TaskFlow 1.0.0 contains seven defects on purpose, so seven of its tests are expected to fail. The website was tested at 1366 × 820 and with a Pixel 7 profile, in Chromium.

## Website tests

| Test | Desktop | Mobile |
|---|---|---|
${titles.map((t) => `| ${t} | ${status("desktop", t)} | ${status("mobile", t)} |`).join("\n")}

## Failures in this run

${failures.length ? failures.join("\n") : "None."}

## Problems found and fixed during development

| Problem | Found by | Fix |
|---|---|---|
| A link in the demo sometimes did nothing. Prefetch files had the wrong names in builds made on Windows. | Repeated TaskFlow tests | \`scripts/fix-export.mjs\` corrects the names after each build |
| The user manual PDF showed empty boxes instead of screenshots. | Opening the PDF | The PDFs are created after the images are in the build. A missing image now stops the script |
| Wide diagrams were cut off at a width of 1366 pixels. | Looking at the page | Diagrams shrink to fit, and the contents list appears only on wider screens |
| The Issues column of the data checker was outside the visible area. | Looking at the page | The column is now next to the record ID |
| The sidebar was not a landmark for screen readers. | Accessibility scan | The sidebar is now a header element |

## Not tested

- Firefox, Safari and real mobile devices.
- A screen reader. The automated scan finds only some accessibility problems.
- Whether LinkedIn opens the profile for visitors who are not signed in.
- The site on its public address, because it has not been published.
`);
console.log("docs/PORTFOLIO_QA_REPORT.md updated");
