import Link from "next/link";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { CertificateCard, certificateLink } from "@/components/CertificateCard";
import { Icon } from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import { credentials, type Credential } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Certifications", "Education, certificates, training and English proficiency of Khofifah Dharmasari.", "/certifications");

/** Order of the groups. Entries come from `credentials` in src/content/profile.ts. */
const order: Credential["category"][] = ["Certifications", "Training", "English proficiency", "Education"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Body({ t }: { t: Translate }) {
  const groups = order.map((category) => ({ category, items: credentials.filter((c) => c.category === category) })).filter((g) => g.items.length);
  return (
    <div className="wrap">
      <PageHead title={t("Certifications")}>{credentials.some((c) => !certificateLink(c) && !c.verifyUrl) && <p>{t("Certificates without a download are listed by title only, because the file has not been added to this site yet.")}</p>}</PageHead>
      {groups.map((g) => (
        <Section key={g.category} id={slug(g.category)} title={t(g.category)}>
          <div className="grid two">
            {g.items.map((c) => <CertificateCard key={c.title} c={c} t={t} />)}
          </div>
        </Section>
      ))}
      <div className="row">
        <Link className="btn" href="/resume">{t("Resume")}</Link>
        <Link className="btn" href="/documents"><Icon name="documents" />{t("Documents and certifications")}</Link>
      </div>
    </div>
  );
}

export default function Page() {
  return <Localized title="Certifications" page={(t) => <Body t={t} />} />;
}
