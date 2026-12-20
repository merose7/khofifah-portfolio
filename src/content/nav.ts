export type NavItem = { href: string; label: string; icon: string; within?: string[] };

/** Pages that are now reached from the Portfolio page. They stay online and keep their links. */
export const portfolioRoutes = ["/projects", "/skills", "/technical-writing", "/qa-testing", "/ai-assisted-qa", "/data-administration", "/documents"];

/** Header order: these five links, then the GitHub and LinkedIn icons from src/content/site.ts. */
export const nav: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/portfolio", label: "Portfolio", icon: "projects", within: portfolioRoutes },
  { href: "/resume", label: "Resume", icon: "file", within: ["/about", "/cv", "/certifications"] },
  { href: "/giving-back", label: "Giving Back", icon: "heart" },
  { href: "/contact", label: "Contact", icon: "contact" },
];

/** Pages that are no longer in the header but are still linked and listed in the sitemap. */
export const otherRoutes = ["/about", "/certifications"];
