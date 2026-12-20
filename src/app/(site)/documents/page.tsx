import { fileExists } from "@/components/DocPage";
import { m } from "@/lib/i18n";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { LibraryBrowser, type LibraryItem } from "@/components/LibraryBrowser";
import { PageHead } from "@/components/Page";
import { allDocs, docHref, docPdf } from "@/content/docs";
import { credentials } from "@/content/profile";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Documents & Certifications", "CV, education, certificates and downloadable work samples.", "/documents");
const file = (path: string | null) => (path && fileExists(path) ? path : undefined);

function Body({ t }: { t: Translate }) {
  const items: LibraryItem[] = [
    ...(file(site.cv) ? [{ title: "Curriculum vitae", detail: "PDF, created from the facts on this site.", category: "CV and resume", file: file(site.cv) }] : []),
    ...credentials.map((c) => ({ title: c.title, detail: c.note ? m`${c.issuer}. ${c.note}` : m`${c.issuer}.`, category: c.category, file: file(c.file), url: c.url })),
    ...allDocs.filter((d) => file(docPdf(d))).map((d) => ({ title: d.title, detail: m`${d.kind}, ${d.docNo}.`, category: "Work samples", href: docHref(d), file: docPdf(d) })),
  ];
  return (
    <div className="wrap">
      <PageHead title={t("Documents & Certifications")}><p>{t("Certificates without a download are listed by title only, because the file has not been added to this site yet.")}</p></PageHead>
      <LibraryBrowser items={items.map((i) => ({ ...i, title: t(i.title), detail: t(i.detail), search: t(i.title) === i.title ? undefined : `${i.title} ${i.detail} ${i.category}` }))} />
    </div>
  );
}

export default function Page() {
  return <Localized title="Documents & Certifications" page={(t) => <Body t={t} />} />;
}
