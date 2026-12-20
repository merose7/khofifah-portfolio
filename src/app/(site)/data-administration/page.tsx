import Link from "next/link";
import { Rich } from "@/components/Rich";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { DataTable } from "@/components/Blocks";
import { DataChecker } from "@/components/DataChecker";
import { fileExists } from "@/components/DocPage";
import { Icon } from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import { allDocs, docHref } from "@/content/docs";
import { minutes } from "@/content/docs/writing-b";
import { rawRecords } from "@/content/records";
import { site } from "@/content/site";
import { cleanRecords } from "@/lib/records";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Data & Administration", "An interactive data checker, correction log, Excel workbook, document register and action tracker with fictional data.", "/data-administration");
const workbook = "/files/registration-data-workbook.xlsx";

function Body({ t }: { t: Translate }) {
  const { changes } = cleanRecords(rawRecords);
  const actions = minutes.blocks.flatMap((b) => ("table" in b && b.table.head[0] === "No." ? [b.table] : []))[0];
  return (
    <div className="wrap">
      <PageHead title={t("Data & Administration")}><p>{t("Samples for data entry, checking and record keeping. All people and records are fictional.")}</p></PageHead>
      <Section id="checker" title={t("Data checker")} intro={t("A list of training registrations with typical entry errors. Highlighted cells break a rule. Switch to the cleaned version to see what could be corrected safely.")}><DataChecker /></Section>
      <Section id="correction-log" title={t("Correction log")} intro={t("Only entries with one possible meaning were corrected. Missing values, unclear dates and possible duplicates are left for a person to decide.")}>
        <DataTable head={["Record", "Field", "Before", "After", "Rule"].map(t)} rows={changes.map((c) => [c.recordId, t(c.field), `“${c.from}”`, `“${c.to}”`, t(c.rule)])} />
        <p><Link href="/projects/registration-data-cleanup">{t("Read the case study")}</Link></p>
      </Section>
      {fileExists(workbook) && (
        <Section id="workbook" title={t("Excel workbook")} intro={t("The same data as a spreadsheet. It also opens in Google Sheets.")}>
          {/* The names are the sheet names in the file, so they are not translated. */}
          <ul className="lines">
            {[["Summary", "Totals calculated with COUNTA, COUNTBLANK and COUNTIF formulas."], ["Original", "The data as entered, with issues highlighted."], ["Cleaned", "Corrected data with drop-down lists and a duplicate check in each row."], ["Open issues", "Records that need a decision."], ["Correction log", "Old value, new value and rule for each change."], ["Document register", "All documents in this portfolio."]].map(([n, text]) => <li key={n}><div><strong lang="en">{n}</strong><p className="muted">{t(text)}</p></div></li>)}
          </ul>
          <p><a className="btn primary" href={workbook} download><Icon name="download" />{t("Download workbook (XLSX)")}</a></p>
        </Section>
      )}
      <Section id="register" title={t("Document register")} intro={t("A real register of the sample documents on this site.")}>
        <div className="table-wrap" tabIndex={0} role="group" aria-label={t("Document register")}>
          <table>
            <thead><tr><th scope="col">{t("Document no.")}</th><th scope="col">{t("Title")}</th><th scope="col">{t("Type")}</th><th scope="col">{t("Version")}</th><th scope="col">{t("Date")}</th><th scope="col">{t("Review")}</th></tr></thead>
            <tbody>{allDocs.map((d) => <tr key={d.docNo}><td className="nowrap">{d.docNo}</td><td><Link href={docHref(d)}>{t(d.title)}</Link></td><td>{t(d.kind)}</td><td>{d.version}</td><td className="nowrap">{t(d.date)}</td><td>{t(site.signOff ? "Complete" : "Open")}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section id="tracker" title={t("Action tracker")} intro={<Rich text={t("Actions from the fictional [defect review meeting](/technical-writing/meeting-minutes).")} />}><DataTable {...actions} t={t} /></Section>
    </div>
  );
}

export default function Page() {
  return <Localized title="Data & Administration" page={(t) => <Body t={t} />} />;
}
