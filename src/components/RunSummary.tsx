import { m, type Translate } from "@/lib/i18n";
import { formatDate, getRun, tally } from "@/lib/results";
import { Icon } from "./Icon";

export function RunSummary({ build, title, t }: { build: string; title: string; t: Translate }) {
  const run = getRun(build);
  const sum = tally(build);
  const parts = [["pass", "Passed", sum.passed, "pass"], ["fail", "Failed", sum.failed, "fail"], ["none", "Not executed yet", sum.notRun, "none"]] as const;
  return (
    <div className="card run" data-testid={`run-${build}`}>
      <h3>{t(title)}</h3>
      <p>{t(run ? m`Run on ${formatDate(run.runAt)} with Playwright ${run.playwright} in ${run.browser}.` : "Not executed yet.")}</p>
      <div className="bar" aria-hidden="true">{parts.map(([cls, label, n]) => n > 0 && <span key={cls} className={cls} style={{ flexGrow: n }} title={t(m`${label}: ${n} of ${sum.total}`)} />)}</div>
      <ul className="legend">{parts.map(([cls, label, n, icon]) => <li key={cls}><Icon name={icon} />{t(label)}: <strong>{n}</strong></li>)}</ul>
    </div>
  );
}
