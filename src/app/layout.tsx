import type { Metadata, Viewport } from "next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "@fontsource-variable/atkinson-hyperlegible-mono/wght.css";
import "./globals.css";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { languageScript } from "@/lib/language-script";
import { themeScript } from "@/lib/theme-script";

export const metadata: Metadata = {
  ...pageMeta("Portfolio", site.description, "/"),
  metadataBase: new URL(site.url ?? "http://localhost:3000"),
  title: { default: `${site.name} | Technical Writing, QA & Data`, template: `%s | ${site.name}` },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1216" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + ";" + languageScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
