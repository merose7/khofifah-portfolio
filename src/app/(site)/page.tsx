import Link from "next/link";
import { m } from "@/lib/i18n";
import { toCard } from "@/lib/cards";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { Claims } from "@/components/Claims";
import { fileExists } from "@/components/DocPage";
import { Icon } from "@/components/Icon";
import { Section } from "@/components/Page";
import { ProjectCard } from "@/components/ProjectCard";
import { claims, education, roles } from "@/content/profile";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const areas = [
  { href: "/technical-writing", title: "Technical documentation", text: "Manuals, specifications, references and procedures." },
  { href: "/qa-testing", title: "Manual QA and quality assurance", text: "Test plans, cases, bug reports and release summaries." },
  { href: "/projects/taskflow-playwright", title: "QA automation with Playwright", text: "A skill in development, with code and real results." },
  { href: "/data-administration", title: "Data accuracy and records", text: "Validation, duplicate checks and a correction log." },
  { href: "/data-administration#tracker", title: "Administrative and project support", text: "Registers, meeting minutes and action trackers." },
];

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <header className="hero">
        <h1>{site.name}</h1>
        <p className="role">{t(site.headline)}</p>
        <p className="intro">{t(site.intro)}</p>
        <div className="row">
          <Link className="btn primary" href="/portfolio#projects">{t("View projects")}</Link>
          {fileExists(site.cv) && <a className="btn" href={site.cv} hrefLang="en" download><Icon name="download" />{t("Download CV")}</a>}
          <Link className="btn" href="/contact"><Icon name="contact" />{t("Contact me")}</Link>
        </div>
      </header>

      <Section id="evidence" title={t("What I can do, and where to check it")} intro={t("Each statement has a link to something you can open. The label shows whether I have done this in paid work or in a practice project.")}>
        <Claims roles={roles} claims={claims.map((c) => ({ ...c, text: t(c.text), evidence: c.evidence.map((e) => ({ ...e, label: t(e.label) })) }))} />
      </Section>

      <Section title={t("Featured projects")} intro={t("The samples use a fictional product, because documents from my employers are confidential.")}>
        <div className="grid two">{projects.filter((p) => p.featured).map((p) => <ProjectCard key={p.slug} p={toCard(p, t)} />)}</div>
        <p><Link href="/projects">{t(m`See all ${projects.length} projects`)}</Link></p>
      </Section>

      <Section title={t("Areas of work")}>
        <ul className="lines">
          {areas.map((a) => <li key={a.title}><div><strong><Link href={a.href}>{t(a.title)}</Link></strong><p className="muted">{t(a.text)}</p></div></li>)}
        </ul>
      </Section>

      <Section title={t("Background")}>
        <div className="grid two">
          <div className="card"><h3>{t(education.degree)}</h3><p>{t(education.school)}. {t(education.year)}.</p><Link href="/documents">{t("Documents and certifications")}</Link></div>
          <div className="card"><h3>{t("Technical writing and QA since February 2026")}</h3><p>{t("Currently at PT Maxxima Innovative Engineering. Earlier freelance work in data entry and records, and a teaching assistant role.")}</p><Link href="/about">{t("More about me")}</Link></div>
        </div>
      </Section>

      <section className="note blue" aria-labelledby="cta">
        <h2 id="cta">{t("Looking for someone for a documentation, QA or data role?")}</h2>
        <p>{t("I would be glad to hear about it.")}</p>
        <p><Link className="btn primary" href="/contact">{t("Contact me")}</Link></p>
      </section>
    </div>
  );
}

export default function Page() {
  return <Localized title="Khofifah Dharmasari | Technical Writing, QA & Data" page={(t) => <Body t={t} />} />;
}
