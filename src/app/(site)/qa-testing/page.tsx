import Link from "next/link";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { StatusBadge } from "@/components/Badges";
import { CaseBrowser, type CaseRow } from "@/components/CaseBrowser";
import { Icon } from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import { RunSummary } from "@/components/RunSummary";
import { docHref, qaDocs } from "@/content/docs";
import { bugs } from "@/content/qa/bugs";
import { cases } from "@/content/qa/cases";
import { pageMeta } from "@/lib/meta";
import { bugStatus, builds, outcome } from "@/lib/results";

export const metadata = pageMeta("QA & Testing", "Test plan, test cases, bug reports and real Playwright results for a demo app you can open.", "/qa-testing");

const methods = [
  ["Functional testing", "Each requirement has at least one test. Positive cases show that it works. Negative cases show that wrong input is handled."],
  ["Boundaries and validation", "Values on both sides of a limit are tested, such as 80 and 81 characters."],
  ["Regression", "Every defect adds a case to a short list that is repeated for each new build."],
  ["Interface and small screens", "Pages are checked at 360 pixels wide. Visual consistency is a manual check."],
  ["Basic accessibility", "An automated scan is combined with manual keyboard and screen reader cases."],
  ["Defect lifecycle", "Reported, reviewed, fixed, retested and closed. A defect is closed only after its test has passed on the new build."],
];

function Body({ t }: { t: Translate }) {
  const rows: CaseRow[] = cases.map((c) => ({
    ...c,
    title: t(c.title), pre: t(c.pre), steps: c.steps.map(t), data: t(c.data), expected: t(c.expected),
    search: t(c.title) === c.title ? "" : `${c.title} ${c.type}`,
    results: Object.fromEntries(builds.map((b) => {
      const { status, actual, result } = outcome(c, b);
      return [b, { status, actual: t(actual), screenshot: result?.screenshot, file: result?.file }];
    })),
  }));
  return (
    <div className="wrap">
      <PageHead title={t("QA & Testing")}><p>{t("TaskFlow is a fictional task manager with two builds. Build 1.0.0 contains seven defects that were added on purpose. Build 1.1.0 contains the fixes. You can open both and repeat any test.")}</p></PageHead>
      <div className="row">
        <Link className="btn primary" href="/demo/taskflow?build=1.0.0"><Icon name="bug" />{t("Open build 1.0.0 with defects")}</Link>
        <Link className="btn" href="/demo/taskflow?build=1.1.0"><Icon name="play" />{t("Open build 1.1.0")}</Link>
      </div>
      <Section title={t("Latest test runs")} intro={t("These numbers are read from the Playwright report. Manual cases stay “Not executed yet” until someone runs them.")}>
        <div className="grid two">
          <RunSummary build="1.0.0" title="Build 1.0.0, with defects" t={t} />
          <RunSummary build="1.1.0" title="Build 1.1.0, after the fixes" t={t} />
        </div>
      </Section>
      <Section title={t("Defects")}>
        <div className="table-wrap" tabIndex={0} role="group" aria-label={t("Defects")}>
          <table>
            <thead><tr><th scope="col">ID</th><th scope="col">{t("Defect")}</th><th scope="col">{t("Severity")}</th><th scope="col">{t("Test")}</th><th scope="col">{t("Status")}</th></tr></thead>
            <tbody>{bugs.map((b) => <tr key={b.id}><td className="nowrap">{b.id}</td><td>{t(b.title)}</td><td>{t(b.severity)}</td><td className="nowrap">{b.testCase}</td><td><StatusBadge status={bugStatus(b)} label={t(bugStatus(b))} /></td></tr>)}</tbody>
          </table>
        </div>
        <p><Link href="/qa-testing/bug-reports">{t("Read the full bug reports")}</Link></p>
      </Section>
      <Section title={t("Test cases")} intro={t("Expected results were written before the run. Actual results change with the selected build.")}><CaseBrowser rows={rows} builds={builds} /></Section>
      <Section title={t("Test documents")}>
        <ul className="lines">{qaDocs.map((d) => <li key={d.slug}><div><strong><Link href={docHref(d)}>{t(d.kind)}</Link></strong><p className="muted">{t(d.purpose)}</p></div><span className="muted mono">{d.docNo}</span></li>)}</ul>
      </Section>
      <Section title={t("How the testing was done")}>
        <div className="grid">{methods.map(([name, text]) => <div className="card" key={name}><h3>{t(name)}</h3><p>{t(text)}</p></div>)}</div>
      </Section>
      <Section title={t("Automation and AI")}>
        <p><Link href="/projects/taskflow-playwright">{t("How the Playwright tests are built")}</Link></p>
        <p><Link href="/ai-assisted-qa">{t("How AI tools can support testing, with a worked example")}</Link></p>
      </Section>
    </div>
  );
}

export default function Page() {
  return <Localized title="QA & Testing" page={(t) => <Body t={t} />} />;
}
