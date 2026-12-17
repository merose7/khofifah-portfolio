import Link from "next/link";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { LevelBadge } from "@/components/LevelBadge";
import { PageHead, Section } from "@/components/Page";
import { levels, skillGroups, type Level } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Skills", "Skills in technical writing, QA, data and administration, with an honest level and a link to evidence.", "/skills");

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <PageHead title={t("Skills")}><p>{t("Labels describe where a skill was used. There are no percentages, because they would not mean anything.")}</p></PageHead>
      <dl className="kv">{(Object.entries(levels) as [Level, string][]).map(([l, text]) => <div key={l} style={{ display: "contents" }}><dt><LevelBadge level={l} label={t(l)} /></dt><dd>{t(text)}</dd></div>)}</dl>
      {skillGroups.map((g) => (
        <Section key={g.title} title={t(g.title)}>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">{t("Skill")}</th><th scope="col">{t("Level")}</th><th scope="col">{t("Evidence")}</th></tr></thead>
              <tbody>{g.skills.map((s) => <tr key={s.name}><th scope="row" style={{ fontWeight: 500 }}>{t(s.name)}</th><td><LevelBadge level={s.level} label={t(s.level)} /></td><td>{s.evidence ? <Link href={s.evidence.href}>{t(s.evidence.label)}</Link> : <span className="muted">{t("Described in the CV")}</span>}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>
      ))}
    </div>
  );
}

export default function Page() {
  return <Localized title="Skills" page={(t) => <Body t={t} />} />;
}
