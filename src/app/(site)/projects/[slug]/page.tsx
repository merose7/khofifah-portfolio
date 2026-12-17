import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Localized } from "@/components/Localized";
import { m, type Translate } from "@/lib/i18n";
import { OriginBadge, StatusBadge } from "@/components/Badges";
import { Blocks } from "@/components/Blocks";
import { PageHead, Section } from "@/components/Page";
import { findProject, projects, type Project } from "@/content/projects";
import { sourceUrl } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { formatDate, siteRuns } from "@/lib/results";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = findProject((await params).slug);
  return pageMeta(p.title, p.summary, `/projects/${p.slug}`);
}

/** Shows part of the real source file, so the excerpt cannot become outdated. */
function excerpt({ path, from, to }: NonNullable<Project["code"]>) {
  const source = readFileSync(join(process.cwd(), path), "utf8").replaceAll("\r\n", "\n");
  const start = source.indexOf(from);
  const end = source.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`Excerpt not found in ${path}`);
  const indent = source.slice(source.lastIndexOf("\n", start) + 1, start);
  return (indent + source.slice(start, end + to.trimEnd().length)).split("\n").map((l) => l.slice(indent.length)).join("\n");
}
const List = ({ items, t }: { items: string[]; t: Translate }) => <ul>{items.map((s) => <li key={s}>{t(s)}</li>)}</ul>;

export default async function Page({ params }: Props) {
  const p = findProject((await params).slug);
  return <Localized title={p.title} page={(t) => <Body p={p} t={t} />} />;
}

function Body({ p, t }: { p: Project; t: Translate }) {
  return (
    <div className="wrap" style={{ gap: "2.5rem" }}>
      <p><Link href="/projects">{t("Back to Projects")}</Link></p>
      <PageHead title={t(p.title)}><p>{t(p.summary)}</p></PageHead>
      <dl className="kv">
        <dt>{t("Type")}</dt><dd><OriginBadge origin={p.origin} label={t(p.origin)} /></dd>
        <dt>{t("Category")}</dt><dd>{p.categories.map(t).join(", ")}</dd>
        <dt>{t("Skills")}</dt><dd>{p.skills.map(t).join(", ")}</dd>
        <dt>{t("Tools")}</dt><dd>{p.tools.map(t).join(", ")}</dd>
      </dl>
      <Section title={t("Overview")}><div className="prose"><p>{t(p.overview)}</p></div></Section>
      <Section title={t("Objective")}><div className="prose"><p>{t(p.objective)}</p></div></Section>
      <Section title={t("Scope")}><div className="prose"><List items={p.scope} t={t} /></div></Section>
      <Section title={t("Approach")}><div className="prose"><List items={p.approach} t={t} /></div></Section>
      <Section title={t("Work samples")}>
        {p.evidence && <Blocks blocks={p.evidence} t={t} />}
        {p.code && <><p>{t(p.code.note)} {t("From")} <code>{p.code.path}</code>:</p><pre tabIndex={0}><code>{excerpt(p.code)}</code></pre></>}
        <ul className="lines">{p.samples.map((s) => <li key={s.href}><Link href={s.href}>{t(s.label)}</Link></li>)}</ul>
      </Section>
      {p.slug === "portfolio-website" && (
        <Section id="test-results" title={t("Website test results")}>
          {Object.keys(siteRuns).length === 0 && <p>{t("Not executed yet.")}</p>}
          {Object.entries(siteRuns).map(([name, run]) => run && (
            <details key={name}>
              <summary>{t(m`${name === "mobile" ? "Mobile" : "Desktop"}: ${run.tests.filter((x) => x.status === "Passed").length} of ${run.tests.length} passed, ${formatDate(run.runAt)}`)}</summary>
              <div><ul className="lines">{run.tests.map((x) => <li key={x.title}><span>{t(x.title)}</span><StatusBadge status={x.status} label={t(x.status)} /></li>)}</ul></div>
            </details>
          ))}
        </Section>
      )}
      <Section title={t("Challenges and decisions")}>
        <div className="grid two">{p.decisions.map((d) => <div className="card" key={d.title}><h3>{t(d.title)}</h3><p>{t(d.text)}</p></div>)}</div>
      </Section>
      <Section title={t("Outcomes")}><div className="prose"><List items={p.outcomes} t={t} /></div></Section>
      <Section title={t("Lessons learned")}><div className="prose"><List items={p.lessons} t={t} /></div></Section>
      {p.sources.length > 0 && (
        <Section title={t("Source files")}>
          <ul className="taglist">{p.sources.map((s) => <li key={s}>{sourceUrl(s) ? <a href={sourceUrl(s)!}><code>{s}</code></a> : <code>{s}</code>}</li>)}</ul>
        </Section>
      )}
    </div>
  );
}
