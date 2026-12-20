import { fileExists } from "@/components/DocPage";
import type { Credential } from "@/content/profile";
import type { Translate } from "@/lib/i18n";
import { Icon } from "./Icon";

/** Where "View certificate" leads: the file in public/files/ first, then the online copy. */
export const certificateLink = (c: Credential) => (c.file && fileExists(c.file) ? { href: c.file, external: false } : c.url ? { href: c.url, external: true } : null);

/** A compact card. It shows only what is recorded in src/content/profile.ts, and no picture of the certificate. */
export function CertificateCard({ c, t, level = 3 }: { c: Credential; t: Translate; level?: 3 | 4 }) {
  const H = level === 3 ? "h3" : "h4";
  const view = certificateLink(c);
  const newTab = <span className="sr-only"> {t(c.title)} ({t("opens in a new tab")})</span>;
  return (
    <article className="card cert">
      <div className="cert-head">
        <span className="cert-icon" aria-hidden="true"><Icon name="award" /></span>
        <div>
          {c.area && <p className="small">{t(c.area)}</p>}
          <H>{t(c.title)}</H>
          <p className="small">{c.issuer}{c.year && ` · ${c.year}`}</p>
        </div>
      </div>
      {c.summary && <p>{t(c.summary)}</p>}
      <div className="actions">
        {view && <a className="btn sm" href={view.href} target="_blank" rel="noopener noreferrer"><Icon name={view.external ? "external" : "file"} />{t("View certificate")}{newTab}</a>}
        {c.verifyUrl && <a className="btn sm quiet" href={c.verifyUrl} target="_blank" rel="noopener noreferrer"><Icon name="tick" />{t("Verify")}{newTab}</a>}
        {!view && !c.verifyUrl && <span className="badge outline"><Icon name="none" />{t("Certificate not added yet")}</span>}
      </div>
    </article>
  );
}
