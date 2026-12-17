export type NavItem = { href: string; label: string; icon: string; child?: boolean };

export const nav: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/skills", label: "Skills", icon: "skills" },
  { href: "/technical-writing", label: "Technical Writing", icon: "writing" },
  { href: "/qa-testing", label: "QA & Testing", icon: "qa" },
  { href: "/ai-assisted-qa", label: "AI-Assisted QA", icon: "ai", child: true },
  { href: "/data-administration", label: "Data & Administration", icon: "data" },
  { href: "/documents", label: "Documents & Certifications", icon: "documents" },
  { href: "/about", label: "About Me", icon: "about" },
  { href: "/contact", label: "Contact", icon: "contact" },
];
