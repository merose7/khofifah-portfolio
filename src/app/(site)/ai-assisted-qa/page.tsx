import Link from "next/link";
import { m } from "@/lib/i18n";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { StatusBadge } from "@/components/Badges";
import { DataTable } from "@/components/Blocks";
import { PageHead, Section } from "@/components/Page";
import { ideas, prompt, uses } from "@/content/ai";
import { bugs } from "@/content/qa/bugs";
import { cases } from "@/content/qa/cases";
import { requirements } from "@/content/qa/requirements";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { outcome } from "@/lib/results";

export const metadata = pageMeta("AI-Assisted QA", "How AI tools can support testing, with a worked example that keeps suggestions and verified results apart.", "/ai-assisted-qa");

const tone = { Kept: "green", Rejected: "red", Question: "amber" };

function Body({ t }: { t: Translate }) {
  const requirement = requirements.find((r) => r.id === "FR-05")!;
  const used = [...new Set(ideas.flatMap((i) => i.cases))].map((id) => cases.find((c) => c.id === id)!);
  const count = (d: string) => ideas.filter((i) => i.decision === d).length;
  return (
    <div className="wrap">
      <PageHead title={t("AI-Assisted QA")}><p>{t("AI tools can suggest tests and improve wording. They cannot tell whether software works. This page shows where they help and how their output is checked.")}</p></PageHead>
      <Section title={t("Where AI helps, and what still needs checking")}><DataTable t={t} head={["Task", "How AI helps", "What a person checks"]} rows={uses.map((u) => [u.task, u.help, u.check])} /></Section>
      <Section title={t("Worked example")} intro={t("One fictional requirement, nine suggestions and their results.")}>
        <h3>{t("1. Requirement")}</h3>
        <div className="note"><p><strong>{requirement.id}:</strong> {t(requirement.text)}</p></div>
        <h3>{t("2. Request to the AI tool")}</h3>
        <blockquote className="note" style={{ margin: 0 }}><p>{t(prompt)}</p></blockquote>
        <h3>{t("3. Suggestions and review")}</h3>
        <p>{t(m`Of nine suggestions, ${count("Kept")} were kept, ${count("Rejected")} were rejected and ${count("Question")} became questions for the product owner.`)}</p>
        <div className="table-wrap" tabIndex={0} role="group" aria-label={t("Suggestions and review")}>
          <table>
            <thead><tr><th scope="col">{t("AI suggestion (not verified)")}</th><th scope="col">{t("Decision")}</th><th scope="col">{t("Reason")}</th><th scope="col">{t("Test cases")}</th></tr></thead>
            <tbody>{ideas.map((i) => <tr key={i.idea}><td>{t(i.idea)}</td><td><span className={`badge ${tone[i.decision]}`}>{t(i.decision)}</span></td><td>{t(i.reason)}</td><td>{i.cases.join(", ") || <span className="muted">{t("None")}</span>}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="muted">{t("Review sign-off")}: {site.signOff ? `${site.signOff.name}, ${t(site.signOff.date)}` : t("open")}.</p>
        <h3>{t("4. Verified results")}</h3>
        <p>{t("Only executed tests count as findings.")}</p>
        <div className="table-wrap" tabIndex={0} role="group" aria-label={t("Verified results")}>
          <table>
            <thead><tr><th scope="col">{t("Test case")}</th><th scope="col">{t("Build 1.0.0")}</th><th scope="col">{t("Build 1.1.0")}</th><th scope="col">{t("Defect found")}</th></tr></thead>
            <tbody>{used.map((c) => <tr key={c.id}><td><span className="mono">{c.id}</span> {t(c.title)}</td><td><StatusBadge status={outcome(c, "1.0.0").status} label={t(outcome(c, "1.0.0").status)} /></td><td><StatusBadge status={outcome(c, "1.1.0").status} label={t(outcome(c, "1.1.0").status)} /></td><td>{bugs.find((b) => b.testCase === c.id)?.id ?? t("None")}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section title={t("Limits and lessons")}>
        <div className="prose"><ul>
          <li>{t("Two suggestions were confident and wrong. They described rules that are common in other products.")}</li>
          <li>{t("The most serious TaskFlow defect, deleting the wrong task from a filtered list, was not in the suggestions. It involves another requirement, and the request covered only one.")}</li>
          <li>{t("The suggestions do not show which test matters most. That depends on what a failure would mean for users.")}</li>
          <li>{t("Only fictional data was used. Confidential requirements should not be sent to an AI tool without permission.")}</li>
        </ul></div>
        <p><Link href="/projects/ai-assisted-test-design">{t("Read the case study")}</Link></p>
      </Section>
    </div>
  );
}

export default function Page() {
  return <Localized title="AI-Assisted QA" page={(t) => <Body t={t} />} />;
}
