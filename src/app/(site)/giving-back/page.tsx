import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { PageHead, Section } from "@/components/Page";
import { givingBack, givingBackKinds } from "@/content/giving-back";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Giving Back", "Knowledge sharing, mentoring, community activities and open-source contributions by Khofifah Dharmasari.", "/giving-back");

function Body({ t }: { t: Translate }) {
  const groups = givingBackKinds.map((kind) => ({ kind, items: givingBack.filter((g) => g.kind === kind) })).filter((g) => g.items.length);
  return (
    <div className="wrap">
      <PageHead title={t("Giving Back")}><p>{t("Knowledge sharing, mentoring, community activities and open-source contributions outside paid work.")}</p></PageHead>
      {groups.length ? groups.map((g) => (
        <Section key={g.kind} title={t(g.kind)}>
          <ul className="lines">
            {g.items.map((i) => (
              <li key={i.title}>
                <div>
                  <strong>{i.link ? <a href={i.link.href} rel="noopener">{t(i.title)}</a> : t(i.title)}</strong>
                  <p className="muted">{[i.org, t(i.period)].filter(Boolean).join(", ")}</p>
                  <p>{t(i.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )) : (
        <div className="empty">
          <h2 style={{ fontSize: "1.15rem" }}>{t("No activities added yet")}</h2>
          <p>{t("This page lists only activities that can be confirmed. None have been added so far.")}</p>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return <Localized title="Giving Back" page={(t) => <Body t={t} />} />;
}
