import { Rich } from "@/components/Rich";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { AboutIntro } from "@/components/AboutIntro";
import { PageHead, Section } from "@/components/Page";
import { education, jobs, languages, roles } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("About Me", "Education, work history and career interests of Khofifah Dharmasari.", "/about");

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <PageHead title={t("About me")} />
      <AboutIntro />
      <Section title={t("Work history")}>
        <div>{jobs.map((j) => <div className="job" key={j.org + j.title}><p className="muted">{t(j.period)}</p><div><h3>{t(j.title)}</h3><p>{j.org}</p><ul>{j.duties.map((d) => <li key={d}>{t(d)}</li>)}</ul></div></div>)}</div>
      </Section>
      <Section title={t("Education and languages")}>
        <dl className="kv"><dt>{t("Degree")}</dt><dd>{t(education.degree)}</dd><dt>{t("University")}</dt><dd>{t(education.school)}</dd><dt>{t("Completed")}</dt><dd>{t(education.year)}</dd><dt>{t("Languages")}</dt><dd>{languages.map(t).join(", ")}</dd></dl>
      </Section>
      <Section title={t("Career interests")} intro={t("I am interested in remote and on-site roles in these areas.")}><ul className="taglist" style={{ color: "var(--text)" }}>{roles.map((r) => <li key={r}>{t(r)}</li>)}</ul></Section>
      <Section title={t("What I am learning")}>
        <div className="prose"><p><Rich text={t("I am developing my test automation skills with Playwright. The [TaskFlow test suite](/projects/taskflow-playwright) is my practice project. I also use AI tools to prepare tests and documents, and I check their output before using it.")} /></p></div>
      </Section>
      <Section title={t("Evidence of my work")}><p><Rich text={t("The [evidence list on the home page](/#evidence) connects each capability to a sample. The [skills page](/skills) shows the level for each skill.")} /></p></Section>
    </div>
  );
}

export default function Page() {
  return <Localized title="About Me" page={(t) => <Body t={t} />} />;
}
