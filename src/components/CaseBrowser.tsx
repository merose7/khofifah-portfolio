"use client";
import { useState } from "react";
import { useT } from "@/lib/language";
import { m } from "@/lib/i18n";
import { StatusBadge } from "./Badges";

export type CaseRow = { id: string; req: string; title: string; type: string; priority: string; method: string; pre: string; steps: string[]; data: string; expected: string; /** English text of a translated row, so both languages can be searched. */ search: string; results: Record<string, { status: string; actual: string; screenshot?: string; file?: string }> };

export function CaseBrowser({ rows, builds }: { rows: CaseRow[]; builds: readonly string[] }) {
  const t = useT();
  const [build, setBuild] = useState(builds[0]);
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = rows.filter((r) => (!status || r.results[build].status === status) && (!q || `${r.id} ${r.req} ${r.title} ${t(r.type)} ${r.search}`.toLowerCase().includes(q)));
  return (
    <>
      <div className="toolbar">
        <div className="field grow"><label htmlFor="case-search">{t("Search test cases")}</label><input id="case-search" className="input" type="search" placeholder={t("ID, requirement or word")} value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <div className="field"><label htmlFor="case-build">{t("Build")}</label><select id="case-build" className="input" value={build} onChange={(e) => setBuild(e.target.value)}>{builds.map((b) => <option key={b}>{b}</option>)}</select></div>
        <div className="field"><label htmlFor="case-status">{t("Status")}</label><select id="case-status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">{t("All")}</option>{["Passed", "Failed", "Not executed yet"].map((s) => <option key={s} value={s}>{t(s)}</option>)}</select></div>
      </div>
      <p role="status" className="muted">{t(m`Showing ${shown.length} of ${rows.length} test cases`)}</p>
      {shown.length === 0 && <div className="empty"><h3>{t("No test cases found")}</h3><p>{t(m`No case matches these filters on build ${build}.`)}</p></div>}
      <div className="section" style={{ gap: "0.5rem" }}>
        {shown.map((c) => {
          const r = c.results[build];
          return (
            <details key={c.id}>
              <summary><span className="mono">{c.id}</span> {c.title} <StatusBadge status={r.status} label={t(r.status)} /></summary>
              <div>
                <dl className="kv">
                  <dt>{t("Requirement")}</dt><dd>{c.req}</dd>
                  <dt>{t("Type")}</dt><dd>{t(m`${c.type}, ${c.priority.toLowerCase()} priority, ${c.method.toLowerCase()}`)}</dd>
                  <dt>{t("Precondition")}</dt><dd>{c.pre}</dd>
                  <dt>{t("Test data")}</dt><dd>{c.data}</dd>
                  <dt>{t("Steps")}</dt><dd><ol style={{ margin: 0, paddingLeft: "1.2rem" }}>{c.steps.map((s) => <li key={s}>{s}</li>)}</ol></dd>
                  <dt>{t("Expected result")}</dt><dd>{c.expected}</dd>
                  <dt>{t("Actual result")}</dt><dd>{r.actual}</dd>
                  {r.file && <><dt>{t("Automated in")}</dt><dd><code>{r.file}</code></dd></>}
                </dl>
                {r.screenshot && <p><a href={r.screenshot}>{t(m`View the failure screenshot for ${c.id}`)}</a></p>}
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}
