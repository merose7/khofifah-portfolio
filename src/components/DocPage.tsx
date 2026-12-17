import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { docPdf, type Doc } from "@/content/docs";
import { m, type Translate } from "@/lib/i18n";
import { site } from "@/content/site";
import { anchor, Blocks } from "./Blocks";
import { Icon } from "./Icon";

/** Checked at build time, so a download is offered only when the file exists. */
export const fileExists = (url: string) => existsSync(join(process.cwd(), "public", url));

export function DocPage({ doc, back, t }: { doc: Doc; t: Translate; back: { href: string; label: string } }) {
  const pdf = docPdf(doc);
  const headings = doc.blocks.flatMap((b) => ("h2" in b ? [b.h2] : []));
  return (
    <div className="wrap doc">
      <div className="row no-print" style={{ justifyContent: "space-between" }}>
        <Link href={back.href}>{t(m`Back to ${back.label}`)}</Link>
        {fileExists(pdf) && <a className="btn" href={pdf} hrefLang="en" download><Icon name="download" />{t("Download PDF")}</a>}
      </div>
      <dl className="kv no-print">
        <dt>{t("Purpose")}</dt><dd>{t(doc.purpose)}</dd>
        <dt>{t("Intended reader")}</dt><dd>{t(doc.audience)}</dd>
        <dt>{t("Structure")}</dt><dd>{t(doc.structure)}</dd>
      </dl>
      <div className="doc-layout">
        <article className="paper">
          <div className="doc-head">
            <p className="muted">{t(doc.kind)}</p>
            <h1>{t(doc.title)}</h1>
            <dl className="doc-control">
              <div><dt>{t("Document no.")}</dt><dd>{doc.docNo}</dd></div>
              <div><dt>{t("Version")}</dt><dd>{doc.version}</dd></div>
              <div><dt>{t("Date")}</dt><dd>{t(doc.date)}</dd></div>
              <div><dt>{t("Review")}</dt><dd>{site.signOff ? `${site.signOff.name}, ${site.signOff.date}` : t("Open")}</dd></div>
              <div><dt>{t("Type")}</dt><dd>{t("Portfolio sample, fictional product")}</dd></div>
            </dl>
          </div>
          <Blocks blocks={doc.blocks} t={t} />
        </article>
        {headings.length > 2 && (
          <nav className="doc-toc" aria-label={t("In this document")}>
            <strong>{t("In this document")}</strong>
            <ol>{headings.map((h) => <li key={h}><a href={`#${anchor(h)}`}>{t(h)}</a></li>)}</ol>
          </nav>
        )}
      </div>
    </div>
  );
}
