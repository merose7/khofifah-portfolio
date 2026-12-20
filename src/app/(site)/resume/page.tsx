import Link from "next/link";
import type { Translate } from "@/lib/i18n";
import { m } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { CertificateCard, certificateLink } from "@/components/CertificateCard";
import { fileExists } from "@/components/DocPage";
import { Icon } from "@/components/Icon";
import { LevelBadge } from "@/components/LevelBadge";
import { PageHead, Section } from "@/components/Page";
import { credentials, education, jobs, languages, skillGroups, type CertificateArea } from "@/content/profile";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Resume", "Resume of Khofifah Dharmasari: profile, work experience, education, skills and certifications, with the CV as a PDF download.", "/resume");

/**
 * Only the English CV exists (public/files/khofifah-dharmasari-cv.pdf, printed from /cv).
 * To offer an Indonesian version, add its file here once it exists.
 */
const downloads = [{ label: "Download CV (English, PDF)", file: site.cv, lang: "en" }].filter((d) => fileExists(d.file));

/** Order of the certificate groups. The first FEATURED cards show at once, the rest behind "View all certifications". */
const areas: CertificateArea[] = ["IT & Technical Skills", "Software Development", "Professional Development", "Language Proficiency"];
const FEATURED = 4;

function Downloads({ t }: { t: Translate }) {
  if (!downloads.length) return null;
  return <div className="row">{downloads.map((d) => <a key={d.file} className="btn primary" href={d.file} hrefLang={d.lang} download><Icon name="download" />{t(d.label)}</a>)}</div>;
}

function Body({ t }: { t: Translate }) {
  // The degree is shown under Education, so this section lists certificates and training only.
  const certificates = areas.flatMap((a) => credentials.filter((c) => c.area === a));
  const diplomas = credentials.filter((c) => c.category === "Education");
  const featured = certificates.slice(0, FEATURED);
  const rest = certificates.slice(FEATURED);
  return (
    <div className="wrap">
      <PageHead title={t("Resume")}><p><strong>{t(site.headline)}</strong></p></PageHead>
      <Downloads t={t} />

      <Section id="summary" title={t("Professional summary")}>
        <div className="prose"><p>{t(site.intro)}</p></div>
      </Section>

      <Section id="experience" title={t("Work experience")}>
        <div>{jobs.map((j) => <div className="job" key={j.org + j.title}><p className="muted">{t(j.period)}</p><div><h3>{t(j.title)}</h3><p>{j.org}</p><ul>{j.duties.map((d) => <li key={d}>{t(d)}</li>)}</ul></div></div>)}</div>
      </Section>

      <Section id="education" title={t("Education")}>
        <dl className="kv"><dt>{t("Degree")}</dt><dd>{t(education.degree)}</dd><dt>{t("University")}</dt><dd>{t(education.school)}</dd><dt>{t("Completed")}</dt><dd>{t(education.year)}</dd><dt>{t("Languages")}</dt><dd>{languages.map(t).join(", ")}</dd></dl>
        {diplomas.length > 0 && <div className="grid two">{diplomas.map((c) => <CertificateCard key={c.title} c={c} t={t} />)}</div>}
      </Section>

      <Section id="skills" title={t("Skills and tools")} intro={t("Labels describe where a skill was used. There are no percentages, because they would not mean anything.")}>
        <div className="grid two">
          {skillGroups.map((g) => (
            <article className="card" key={g.title}>
              <h3>{t(g.title)}</h3>
              <ul className="levels">{g.skills.map((s) => <li key={s.name}><span>{t(s.name)}</span><LevelBadge level={s.level} label={t(s.level)} /></li>)}</ul>
            </article>
          ))}
        </div>
        <p><Link href="/skills">{t("View skills with evidence")}</Link></p>
      </Section>

      <Section id="certifications" title={t("Certifications and training")} intro={certificates.some((c) => !certificateLink(c) && !c.verifyUrl) ? t("Certificates without a file are listed by title only, because the file has not been added to this site yet.") : undefined}>
        <div className="grid two">{featured.map((c) => <CertificateCard key={c.title} c={c} t={t} />)}</div>
        {rest.length > 0 && (
          <details className="more-certs">
            <summary>{t("View all certifications")} ({t(m`${rest.length} more`)})</summary>
            <div className="grid two">{rest.map((c) => <CertificateCard key={c.title} c={c} t={t} />)}</div>
          </details>
        )}
      </Section>

      <div className="row">
        <Downloads t={t} />
        <Link href="/about">{t("More about me")}</Link>
      </div>
    </div>
  );
}

export default function Page() {
  return <Localized title="Resume" page={(t) => <Body t={t} />} />;
}
