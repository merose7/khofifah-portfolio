// Starts the static server and a browser, runs a job, then closes both.
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

export async function withServer(job, options = {}) {
  const port = 4180;
  const server = spawn(process.execPath, ["scripts/serve.mjs"], { env: { ...process.env, PORT: String(port) }, stdio: ["ignore", "pipe", "inherit"] });
  const browser = await chromium.launch();
  try {
    await new Promise((resolve, reject) => {
      server.stdout.once("data", resolve);
      server.once("exit", () => reject(new Error("The server did not start.")));
    });
    return await job(await browser.newPage(options), `http://localhost:${port}`);
  } finally {
    await browser.close();
    server.kill();
  }
}
