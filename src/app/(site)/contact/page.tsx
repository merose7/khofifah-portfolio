import { fileExists } from "@/components/DocPage";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { Icon } from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Contact", "Contact Khofifah Dharmasari about documentation, QA, data and administrative roles.", "/contact");

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <PageHead title={t("Contact")}><p>{t("If you have a role in documentation, testing, data or administration, please write to me. A link to the job description and your preferred time zone for a call are helpful.")}</p></PageHead>
      <ul className="lines">
        {site.email && <li><div><strong>{t("Email")}</strong><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div></li>}
        {site.linkedin && <li><div><strong>{t("LinkedIn")}</strong><p><a href={site.linkedin} rel="noopener">{site.linkedin.replace("https://www.", "").replace(/\/$/, "")}</a></p></div></li>}
        {site.github && <li><div><strong>{t("GitHub")}</strong><p><a href={site.github} rel="noopener">{site.github.replace("https://", "")}</a></p></div></li>}
        <li><div><strong>{t("Location")}</strong><p>{t(site.location)}</p></div></li>
      </ul>
      {fileExists(site.cv) && <Section title={t("Curriculum vitae")}><p><a className="btn primary" href={site.cv} hrefLang="en" download><Icon name="download" />{t("Download CV")}</a></p></Section>}
    </div>
  );
}

export default function Page() {
  return <Localized title="Contact" page={(t) => <Body t={t} />} />;
}
