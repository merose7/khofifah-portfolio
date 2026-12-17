import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 4173);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // No retries: a flaky test should be visible, not hidden.
  retries: 0,
  timeout: 60_000,
  workers: 3,
  reporter: [["list"], ["html", { open: "never" }], ["json", { outputFile: "test-results/results.json" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  // Tests run against the production build: run `npm run build` first.
  webServer: { command: "node scripts/serve.mjs", url: `http://localhost:${port}`, reuseExistingServer: !process.env.CI },
  projects: [
    { name: "taskflow-1.0.0", testDir: "./tests/taskflow", metadata: { build: "1.0.0" }, use: { ...devices["Desktop Chrome"] } },
    { name: "taskflow-1.1.0", testDir: "./tests/taskflow", metadata: { build: "1.1.0" }, use: { ...devices["Desktop Chrome"] } },
    { name: "site-desktop", testDir: "./tests/site", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 820 } } },
    { name: "site-mobile", testDir: "./tests/site", use: { ...devices["Pixel 7"] } },
  ],
});
