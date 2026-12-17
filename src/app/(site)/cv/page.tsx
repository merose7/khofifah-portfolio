import { education, jobs, languages, skillGroups } from "@/content/profile";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

/** Source of the CV download. `npm run assets` prints this page to PDF. */
export const metadata = { ...pageMeta("CV", "Curriculum vitae of Khofifah Dharmasari.", "/cv"), robots: { index: false } };

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap" style={{ gap: "1.75rem" }}>
      <article className="paper cv">
        <header className="doc-head" style={{ gap: "0.3rem" }}>
          <h1>{site.name}</h1>
          <p><strong>{t(site.headline)}</strong></p>
          <p>{[t(site.location), site.email, site.linkedin?.replace("https://www.", "").replace(/\/$/, ""), site.url?.replace("https://", "")].filter(Boolean).join(" | ")}</p>
        </header>
        <h2>{t("Profile")}</h2>
        <p>{t(site.intro)}</p>
        <h2>{t("Work experience")}</h2>
        {jobs.map((j) => <div className="job" key={j.org + j.title} style={{ border: 0, padding: 0 }}><p className="muted">{t(j.period)}</p><div style={{ gap: "0.2rem" }}><h3>{t(j.title)}</h3><p>{j.org}</p><ul>{j.duties.map((d) => <li key={d}>{t(d)}</li>)}</ul></div></div>)}
        <h2>{t("Education and languages")}</h2>
        <p><strong>{t(education.degree)}</strong>, {t(education.school)}. {t(education.year)}. {languages.map(t).join(", ")}.</p>
        <h2>{t("Skills")}</h2>
        {skillGroups.map((g) => <p key={g.title}><strong>{t(g.title)}:</strong> {g.skills.filter((s) => s.level !== "Currently Developing").map((s) => t(s.name)).join(", ")}.</p>)}
        <p><strong>{t("Currently developing:")}</strong> {[...new Set(skillGroups.flatMap((g) => g.skills).filter((s) => s.level === "Currently Developing").map((s) => s.name))].filter((n) => n !== "Playwright").map(t).join(", ")}.</p>
      </article>
    </div>
  );
}

export default function Page() {
  return <Localized title="CV" page={(t) => <Body t={t} />} />;
}
