import type { MetadataRoute } from "next";
import { allDocs, docHref } from "@/content/docs";
import { nav, otherRoutes, portfolioRoutes } from "@/content/nav";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";
/** Empty until NEXT_PUBLIC_SITE_URL is set, because a sitemap needs full addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [...nav.map((n) => n.href), ...portfolioRoutes, ...otherRoutes, ...projects.map((p) => `/projects/${p.slug}`), ...allDocs.map(docHref)].map((p) => ({ url: `${site.url}${p}` }));
}
