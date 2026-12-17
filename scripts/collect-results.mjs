// Turns the latest Playwright JSON report into the dataset shown on the site.
// Only the projects included in that run are replaced. Nothing here is typed by hand.
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const target = join(root, "src/content/generated/results.json");
const report = JSON.parse(await readFile(join(root, "test-results/results.json"), "utf8"));
const data = JSON.parse(await readFile(target, "utf8").catch(() => '{"taskflow":{},"site":{}}'));

const plain = (s) => s.replace(/\u001b\[[0-9;]*m/g, "");
/** Keeps the assertion summary and leaves out call logs and local file paths. */
const summary = (message) =>
  plain(message ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => /^(Error:|Locator:|Expected|Received|Timeout)/.test(l) && !/[A-Z]:\\/i.test(l))
    .slice(0, 5)
    .join("\n");

const runs = {};
(function walk(suite, file) {
  suite.suites?.forEach((s) => walk(s, s.file ?? file));
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests) {
      const last = test.results.at(-1);
      const run = (runs[test.projectName] ??= []);
      run.push({ title: spec.title, file: `tests/${(spec.file ?? file).replaceAll("\\", "/")}`, status: last.status, durationMs: Math.round(last.duration), error: summary(last.error?.message), shot: last.attachments.find((a) => a.name === "screenshot")?.path });
    }
  }
})(report, "");

for (const [project, tests] of Object.entries(runs)) {
  const meta = { runAt: report.stats.startTime, playwright: report.config.version, browser: "Chromium" };
  if (project.startsWith("taskflow-")) {
    const build = project.slice("taskflow-".length);
    const folder = join(root, "public/evidence", project);
    await rm(folder, { recursive: true, force: true });
    const results = {};
    for (const t of tests) {
      const id = t.title.match(/^TC-\d{3}/)?.[0];
      if (!id) throw new Error(`Test without a case ID: ${t.title}`);
      if (results[id]) throw new Error(`Case ${id} has more than one test.`);
      const entry = { status: t.status === "passed" ? "Passed" : "Failed", durationMs: t.durationMs, file: t.file };
      if (t.error) entry.error = t.error;
      if (t.shot) {
        await mkdir(folder, { recursive: true });
        await copyFile(t.shot, join(folder, `${id}.png`));
        entry.screenshot = `/evidence/${project}/${id}.png`;
      }
      results[id] = entry;
    }
    data.taskflow[build] = { ...meta, results: Object.fromEntries(Object.entries(results).sort()) };
  } else {
    const name = project.replace("site-", "");
    const folder = join(root, "docs/evidence", name);
    await rm(folder, { recursive: true, force: true });
    const list = [];
    for (const [i, t] of tests.entries()) {
      const entry = { title: t.title, status: t.status === "passed" ? "Passed" : t.status === "skipped" ? "Skipped" : "Failed", durationMs: t.durationMs };
      if (t.error) entry.error = t.error;
      if (t.shot) {
        await mkdir(folder, { recursive: true });
        await copyFile(t.shot, join(folder, `${i + 1}.png`));
        entry.screenshot = `evidence/${name}/${i + 1}.png`;
      }
      list.push(entry);
    }
    data.site[name] = { ...meta, tests: list };
  }
  console.log(`${project}: ${tests.filter((t) => t.status === "passed").length} of ${tests.length} passed`);
}
await writeFile(target, JSON.stringify(data, null, 2) + "\n");
