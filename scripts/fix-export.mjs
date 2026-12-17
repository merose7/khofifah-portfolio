// Next.js static exports built on Windows write prefetch files into nested folders
// ("__next.a/b/__PAGE__.txt"), but the client requests dotted names ("__next.a.b.__PAGE__.txt").
// The resulting 404s can make a link click do nothing. This step restores the expected
// names. On Linux and macOS there is nothing to move.
import { readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out", import.meta.url));
let moved = 0;

async function flatten(dir, prefix, target) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(join(dir, entry.name), name, target);
    else {
      await rename(join(dir, entry.name), join(target, name));
      moved++;
    }
  }
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      await flatten(path, entry.name, dir);
      await rm(path, { recursive: true });
    } else await walk(path);
  }
}

await walk(out);
if (moved) console.log(`Renamed ${moved} prefetch files for static hosting.`);
