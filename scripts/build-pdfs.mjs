// Prints every document page and the CV to PDF. Run after `npm run build`.
import { mkdir, readdir, rm } from "node:fs/promises";
import { withServer } from "./lib.mjs";

const folder = "public/files";
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
const footerStyle = "font-size:8px;width:100%;padding:0 15mm;color:#56616b;display:flex;justify-content:space-between";

await mkdir(folder, { recursive: true });
for (const f of await readdir(folder)) if (/^tf-.*\.pdf$/.test(f)) await rm(`${folder}/${f}`);

await withServer(async (page, url) => {
  async function print(path, file, footer) {
    await page.goto(url + path, { waitUntil: "networkidle" });
    await page.evaluate(async (base) => {
      document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
      await Promise.all([...document.images].map((i) => i.decode().catch(() => Promise.reject(new Error("Image missing: " + i.src)))));
      // Links inside the site need a public address. Without one they become plain text.
      document.querySelectorAll('a[href^="/"]').forEach((a) => {
        if (base) a.href = base + a.getAttribute("href");
        else a.replaceWith(...a.childNodes);
      });
    }, site);
    await page.pdf({
      path: `${folder}/${file}`,
      format: "A4",
      printBackground: true,
      tagged: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="${footerStyle}"><span>${footer}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
    });
  }

  await page.goto(`${url}/data-administration`);
  const docs = await page.locator("#register tbody tr").evaluateAll((rows) => rows.map((r) => ({ no: r.cells[0].textContent, path: r.querySelector("a").getAttribute("href") })));
  for (const d of docs) await print(d.path, `${d.no.toLowerCase()}-${d.path.split("/").pop()}.pdf`, `${d.no} | Portfolio sample, fictional product`);
  await print("/cv", "khofifah-dharmasari-cv.pdf", "Khofifah Dharmasari");
  console.log(`${docs.length} documents and the CV saved as PDF`);
}, { colorScheme: "light" });
