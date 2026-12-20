/**
 * Candidate-level settings. Edit this file first.
 * A `null` link is simply not shown anywhere on the site.
 */
export type SignOff = { name: string; date: string };

export const site = {
  name: "Khofifah Dharmasari",
  headline: "Technical Writer | QA & Testing | Data Operations",
  intro:
    "I am an Information Technology graduate working in technical documentation and manual software testing, with earlier freelance work in data entry and records. I turn complex information into clear documents, find and report software issues, and keep records accurate.",
  description:
    "Portfolio of Khofifah Dharmasari: technical documentation, manual QA, Playwright automation practice, and data and records samples you can open and check.",
  location: "South Jakarta, Indonesia",
  /** Public address of the live site. NEXT_PUBLIC_SITE_URL overrides it, for example for another domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://khofifah-portfolio.vercel.app").replace(/\/$/, "") || null,
  email: "khofifahdharmasari7@gmail.com",
  linkedin: "https://www.linkedin.com/in/khofifah-dharmasari/",
  /** GitHub profile, shown as an icon in the header and on the contact page. `null` hides it. */
  github: "https://github.com/merose7" as string | null,
  /** Set once the repository is public, e.g. https://github.com/<user>/<repo> */
  repoUrl: null as string | null,
  cv: "/files/khofifah-dharmasari-cv.pdf",
  /**
   * Set after personally reviewing every sample document, for example
   * { name: "Khofifah Dharmasari", date: "2027-01-10" }.
   * Until then each sample states that its review is still open.
   */
  signOff: null as SignOff | null,
};

export const sourceUrl = (path: string) =>
  site.repoUrl ? `${site.repoUrl}/blob/main/${path}` : null;
