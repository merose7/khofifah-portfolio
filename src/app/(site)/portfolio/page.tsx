import Link from "next/link";
import { m } from "@/lib/i18n";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { certificateLink } from "@/components/CertificateCard";
import { fileExists } from "@/components/DocPage";
import { Icon } from "@/components/Icon";
import { LevelBadge } from "@/components/LevelBadge";
import { PageHead, Section } from "@/components/Page";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { docHref, docPdf, findDoc, qaDocs, type Doc } from "@/content/docs";
import { credentials, skillGroups } from "@/content/profile";
import { categories, projects } from "@/content/projects";
import { bugs } from "@/content/qa/bugs";
import { cases } from "@/content/qa/cases";
import { site } from "@/content/site";
import { toCard } from "@/lib/cards";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Portfolio", "All work samples in one place: technical writing, QA and testing, data and administration, business analysis, case studies, skills and certifications.", "/portfolio");

const workbook = "/files/registration-data-workbook.xlsx";

const sections = [
  { id: "technical-writing", code: "A", title: "Technical Writing & Documentation" },
  { id: "qa-testing", code: "B", title: "QA & Software Testing" },
  { id: "data-administration", code: "C", title: "Data & Administration" },
  { id: "business-analysis", code: "D", title: "Business Analysis & System Analysis" },
  { id: "projects", code: "E", title: "Projects & Case Studies" },
  { id: "skills-certifications", code: "F", title: "Skills, Tools & Certifications" },
];

/** Technical writing samples, in the order of the categories on this page. */
const writing = ["user-manual", "srs", "functional-specification", "data-dictionary", "process-flowcharts", "uml-diagrams", "meeting-minutes", "prd", "technical-report", "release-notes", "api-reference", "sop-bug-reporting"].map(findDoc);

/** Every card points to a sample that already exists on the site. */
const dataWork = [
  { title: "Data checker", text: "A list of training registrations with typical entry errors. Highlighted cells break a rule.", covers: ["Data entry", "Data validation"], href: "/data-administration" },
  { title: "Correction log", text: "Only entries with one possible meaning were corrected. Missing values, unclear dates and possible duplicates are left for a person to decide.", covers: ["Data verification"], href: "/data-administration#correction-log" },
  { title: "Excel workbook", text: "Totals calculated with COUNTA, COUNTBLANK and COUNTIF formulas.", covers: ["Report preparation"], href: "/data-administration#workbook", file: workbook },
  { title: "Document register", text: "A real register of the sample documents on this site.", covers: ["Recordkeeping", "Administrative documentation"], href: "/data-administration#register" },
  { title: "Action tracker", text: "Actions from the fictional defect review meeting.", covers: ["Administrative documentation"], href: "/data-administration#tracker" },
];

const analysis = [
  { title: "Requirements analysis", docs: ["prd", "srs", "traceability-matrix"] },
  { title: "Business process flow", docs: ["process-flowcharts"] },
  { title: "System workflow", docs: ["functional-specification", "uml-diagrams"] },
  { title: "Use case and process mapping", docs: ["uml-diagrams", "process-flowcharts"] },
].map((a) => ({ ...a, docs: a.docs.map(findDoc) }));

function DocCard({ d, t }: { d: Doc; t: Translate }) {
  return (
    <article className="card">
      <p className="small">{t(d.kind)} <span className="mono nowrap">· {d.docNo}</span></p>
      <h3>{t(d.title)}</h3>
      <p>{t(d.purpose)}</p>
      <div className="actions">
        <Link href={docHref(d)}>{t("View document")}<span className="sr-only">: {t(d.title)}</span></Link>
        {fileExists(docPdf(d)) && <a href={docPdf(d)} hrefLang="en" download><Icon name="download" /> {t("PDF")}<span className="sr-only"> {t(m`of ${d.title}`)}</span></a>}
      </div>
    </article>
  );
}

function Body({ t }: { t: Translate }) {
  const qaPages = [
    { title: "Test results and defects", text: m`The latest Playwright runs, the defect list and all ${cases.length} test cases, filtered by build and status.`, href: "/qa-testing", action: "View details" },
    { title: "Screenshot evidence", text: m`The ${bugs.length} bug reports include the screenshots Playwright took when a test failed.`, href: "/qa-testing/bug-reports", action: "View document" },
    { title: "Playwright test suite for TaskFlow", text: "QA automation practice, with the test code and real results.", href: "/projects/taskflow-playwright", action: "View project" },
    { title: "AI-Assisted QA", text: "How AI tools can support testing, with a worked example that keeps suggestions and verified results apart.", href: "/ai-assisted-qa", action: "View details" },
  ];
  return (
    <div className="wrap portfolio">
      <PageHead title={t("Portfolio")}>
        <p>{t("All my work samples on one page, grouped by category. The samples use a fictional product, TaskFlow, because documents from my employers are confidential.")}</p>
      </PageHead>

      <nav className="jump" aria-label={t("Portfolio categories")}>
        <ul>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}><span className="mono" aria-hidden="true">{s.code}</span>{t(s.title)}</a></li>)}</ul>
      </nav>

      <Section id="technical-writing" title={t("Technical Writing & Documentation")} intro={t("User manual, requirements, specifications, diagrams, minutes and project documents. Each one opens as a web page and can be downloaded as a PDF.")}>
        <div className="grid">{writing.map((d) => <DocCard key={d.slug} d={d} t={t} />)}</div>
        <p><Link href="/technical-writing">{t("See the documents grouped by reader")}</Link></p>
      </Section>

      <Section id="qa-testing" title={t("QA & Software Testing")} intro={t("TaskFlow is a fictional task manager with two builds. Build 1.0.0 contains seven defects that were added on purpose. Build 1.1.0 contains the fixes. You can open both and repeat any test.")}>
        <div className="grid">{qaDocs.map((d) => <DocCard key={d.slug} d={d} t={t} />)}</div>
        <div className="grid">
          {qaPages.map((p) => (
            <article className="card" key={p.href}>
              <h3>{t(p.title)}</h3>
              <p>{t(p.text)}</p>
              <div className="actions"><Link href={p.href}>{t(p.action)}<span className="sr-only">: {t(p.title)}</span></Link></div>
            </article>
          ))}
        </div>
        <div className="row">
          <Link className="btn primary" href="/demo/taskflow?build=1.0.0"><Icon name="bug" />{t("Open build 1.0.0 with defects")}</Link>
          <Link className="btn" href="/demo/taskflow?build=1.1.0"><Icon name="play" />{t("Open build 1.1.0")}</Link>
        </div>
      </Section>

      <Section id="data-administration" title={t("Data & Administration")} intro={t("Samples for data entry, checking and record keeping. All people and records are fictional.")}>
        <div className="grid">
          {dataWork.filter((w) => !w.file || fileExists(w.file)).map((w) => (
            <article className="card" key={w.href}>
              <h3>{t(w.title)}</h3>
              <p>{t(w.text)}</p>
              <ul className="taglist" aria-label={t("Covers")}>{w.covers.map((c) => <li key={c}>{t(c)}</li>)}</ul>
              <div className="actions">
                <Link href={w.href}>{t("View details")}<span className="sr-only">: {t(w.title)}</span></Link>
                {w.file && <a href={w.file} download><Icon name="download" /> {t("Download workbook (XLSX)")}</a>}
              </div>
            </article>
          ))}
        </div>
        <p><Link href="/projects/registration-data-cleanup">{t("Read the case study")}</Link></p>
      </Section>

      <Section id="business-analysis" title={t("Business Analysis & System Analysis")} intro={t("The analysis work is shown in the requirements and diagrams for TaskFlow. These links open the same documents as above.")}>
        <ul className="lines">
          {analysis.map((a) => (
            <li key={a.title}>
              <div>
                <strong>{t(a.title)}</strong>
                <p className="muted">{a.docs.map((d, i) => <span key={d.slug}>{i > 0 && ", "}<Link href={docHref(d)}>{t(d.kind)}</Link></span>)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p><Link href="/projects/taskflow-requirements">{t("View project")}: {t("Requirements and diagrams for TaskFlow")}</Link></p>
      </Section>

      <Section id="projects" title={t("Projects & Case Studies")} intro={t("Each project has a label that says where it comes from. Portfolio simulations use a fictional product and were not made for a client.")}>
        <ProjectBrowser projects={projects.map((p) => toCard(p, t))} categories={categories} level={3} />
      </Section>

      <Section id="skills-certifications" title={t("Skills, Tools & Certifications")} intro={t("Labels describe where a skill was used. There are no percentages, because they would not mean anything.")}>
        <div className="grid two">
          {skillGroups.map((g) => (
            <article className="card" key={g.title}>
              <h3>{t(g.title)}</h3>
              <ul className="levels">{g.skills.map((s) => <li key={s.name}><span>{t(s.name)}</span><LevelBadge level={s.level} label={t(s.level)} /></li>)}</ul>
            </article>
          ))}
          <article className="card wide">
            <h3>{t("Education and certificates")}</h3>
            <ul className="levels">
              {credentials.map((c) => (
                <li key={c.title}>
                  <span>{t(c.title)}<span className="muted small"> · {c.issuer}</span></span>
                  {certificateLink(c)
                    ? <a className="btn sm" href={certificateLink(c)!.href} target="_blank" rel="noopener noreferrer"><Icon name="external" />{t("View certificate")}<span className="sr-only"> {t(c.title)} ({t("opens in a new tab")})</span></a>
                    : <span className="badge outline"><Icon name="none" />{t("Certificate not added yet")}</span>}
                </li>
              ))}
            </ul>
            {fileExists(site.cv) && <div className="actions"><a href={site.cv} hrefLang="en" download><Icon name="download" /> {t("Download CV")}</a></div>}
          </article>
        </div>
        <div className="row">
          <Link className="btn" href="/skills">{t("View skills with evidence")}</Link>
          <Link className="btn" href="/certifications">{t("View all certifications")}</Link>
          <Link className="btn" href="/documents"><Icon name="documents" />{t("Documents and certifications")}</Link>
        </div>
      </Section>
    </div>
  );
}

export default function Page() {
  return <Localized title="Portfolio" page={(t) => <Body t={t} />} />;
}
