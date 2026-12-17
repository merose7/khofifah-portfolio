import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    ...(site.url ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: full,
      description,
      type: "website",
      siteName: site.name,
      locale: "en_US",
      ...(site.url ? { url: path } : {}),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.headline}` }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}
