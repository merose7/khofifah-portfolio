import Link from "next/link";
import { m } from "@/lib/i18n";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { fileExists } from "@/components/DocPage";
import { Icon } from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import { docHref, docPdf, writingDocs } from "@/content/docs";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Technical Writing", "User manual, SRS, functional specification, PRD, data dictionary, diagrams, minutes, release notes and more.", "/technical-writing");

const groups = [
  { title: "For users and support staff", slugs: ["user-manual", "release-notes", "sop-bug-reporting"] },
  { title: "For planning and analysis", slugs: ["prd", "srs", "functional-specification", "uml-diagrams", "process-flowcharts"] },
  { title: "For development and project teams", slugs: ["data-dictionary", "api-reference", "technical-report", "meeting-minutes"] },
];

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <PageHead title={t("Technical Writing")}><p>{t("Twelve documents for one fictional product, TaskFlow, grouped by reader. Each one opens as a web page and can be downloaded as a PDF.")}</p></PageHead>
      {groups.map((g) => (
        <Section key={g.title} title={t(g.title)}>
          <div className="grid">
            {g.slugs.map((slug) => writingDocs.find((d) => d.slug === slug)!).map((d) => (
              <article className="card" key={d.slug}>
                <p className="small">{t(d.kind)}</p>
                <h3><Link href={docHref(d)}>{t(d.title)}</Link></h3>
                <p>{t(d.purpose)}</p>
                <p className="small"><strong>{t("Reader:")}</strong> {t(d.audience)}</p>
                {fileExists(docPdf(d)) && <a className="more" href={docPdf(d)} hrefLang="en" download><Icon name="download" /> {t("PDF")}<span className="sr-only"> {t(m`of ${d.title}`)}</span></a>}
              </article>
            ))}
          </div>
        </Section>
      ))}
    </div>
  );
}

export default function Page() {
  return <Localized title="Technical Writing" page={(t) => <Body t={t} />} />;
}
