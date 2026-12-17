import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// `next dev` trusts only "localhost". On any other address it blocks the development
// scripts, so the page appears but no button works. These are this computer's own addresses.
const ownAddresses = Object.values(networkInterfaces()).flatMap((list) => list ?? []).filter((a) => a.family === "IPv4").map((a) => a.address);

// Static export: the portfolio needs no server, so `out/` can be hosted anywhere.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  allowedDevOrigins: [...new Set(["127.0.0.1", ...ownAddresses])],
};

export default config;
