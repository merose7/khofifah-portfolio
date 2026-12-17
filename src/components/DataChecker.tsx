"use client";
import { useState } from "react";
import { rawRecords, type RegistrationRecord } from "@/content/records";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { cleanRecords, COURSES, FIELDS, RECORD_STATUSES, summarise, validate, type Field } from "@/lib/records";
import { Icon } from "./Icon";

const cleaned = cleanRecords(rawRecords);
const empty: RegistrationRecord = { id: "", name: "", email: "", city: "", course: "", date: "", status: "Confirmed" };

export function DataChecker() {
  const t = useT();
  const [view, setView] = useState<"original" | "cleaned">("original");
  const [added, setAdded] = useState<RegistrationRecord[]>([]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState<{ field: Field; asc: boolean } | null>(null);

  const records = [...(view === "original" ? rawRecords : cleaned.records), ...added];
  const issues = validate(records);
  const sum = summarise(records, issues);
  const q = query.trim().toLowerCase();
  let rows = records.map((r, i) => ({ r, issues: issues.filter((x) => x.row === i + 1), key: i }));
  rows = rows.filter(({ r, issues: own }) => (!q || Object.values(r).join(" ").toLowerCase().includes(q)) && (!type || (type === "any" ? own.length > 0 : type === "none" ? own.length === 0 : own.some((x) => x.type === type))));
  if (sort) rows.sort((a, b) => a.r[sort.field].localeCompare(b.r[sort.field]) * (sort.asc ? 1 : -1));
  const toggle = (field: Field) => setSort((s) => (s?.field === field ? { field, asc: !s.asc } : { field, asc: true }));
  const change = (v: "original" | "cleaned") => { setView(v); setType(""); };

  const header = ({ key, label }: (typeof FIELDS)[number]) => (
    <th key={key} scope="col" aria-sort={sort?.field === key ? (sort.asc ? "ascending" : "descending") : undefined}>
                    <button type="button" className="sort" onClick={() => toggle(key)}>{t(label)}<Icon name={sort?.field === key ? (sort.asc ? "up" : "down") : "sort"} /></button>
                  </th>
  );

  return (
    <>
      <div className="chips" role="group" aria-label={t("Dataset version")}>
        <button type="button" className="chip" aria-pressed={view === "original"} onClick={() => change("original")}>{t("Original data")}</button>
        <button type="button" className="chip" aria-pressed={view === "cleaned"} onClick={() => change("cleaned")}>{t("After cleaning")}</button>
      </div>
      <dl className="tiles" data-testid="data-summary">
        <div className="tile"><dt>{t("Records")}</dt><dd>{sum.records}</dd></div>
        <div className="tile"><dt>{t("Without issues")}</dt><dd>{sum.readyRows}</dd></div>
        <div className="tile"><dt>{t("Issues found")}</dt><dd>{sum.issues}</dd></div>
        <div className="tile"><dt>{t("Filled cells")}</dt><dd>{sum.filled} <span className="sub">{t(m`of ${sum.cells}`)}</span></dd></div>
      </dl>
      <div className="toolbar">
        <div className="field grow"><label htmlFor="record-search">{t("Search records")}</label><input id="record-search" type="search" className="input" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <div className="field">
          <label htmlFor="record-issue">{t("Show")}</label>
          <select id="record-issue" className="input" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t("All records")}</option><option value="any">{t("With any issue")}</option><option value="none">{t("Without issues")}</option>
            {sum.byType.map(([issue, n]) => <option key={issue} value={issue}>{t(issue)} ({n})</option>)}
          </select>
        </div>
      </div>
      <p role="status" className="muted">{t(m`Showing ${rows.length} of ${records.length} records`)}</p>
      {rows.length === 0 ? (
        <div className="empty"><h3>{t("No records found")}</h3><p>{t("Change the search text or the filter.")}</p></div>
      ) : (
        <div className="table-wrap" tabIndex={0} role="group" aria-label={t("Registration records")} style={{ maxHeight: "34rem", overflowY: "auto" }}>
          <table>
            <thead>
              <tr>
                {FIELDS.slice(0, 1).map(header)}
                <th scope="col">{t("Issues")}</th>
                {FIELDS.slice(1).map(header)}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ r, issues: own, key }) => {
                const cell = (f: (typeof FIELDS)[number]) => {
                  const bad = own.some((x) => x.field === f.key);
                  return <td key={f.key} className={bad ? "flag" : undefined} style={{ whiteSpace: "pre" }}>{r[f.key] || <span className="muted">{t("(empty)")}</span>}</td>;
                };
                return <tr key={key} data-testid="record-row">
                  {FIELDS.slice(0, 1).map(cell)}
                  <td style={{ minWidth: "15rem" }}>{own.length ? own.map((x) => <div key={x.field + x.type}><strong>{t(x.type)}:</strong> {t(x.detail)}</div>) : <span className="muted">{t("None")}</span>}</td>
                  {FIELDS.slice(1).map(cell)}
                </tr>;
              })}
            </tbody>
          </table>
        </div>
      )}
      <EntryForm records={records} onAdd={(r) => setAdded((a) => [...a, r])} count={added.length} onReset={() => setAdded([])} />
    </>
  );
}

/** Checks a new record with the same rules as the dataset before it is saved. */
function EntryForm({ records, onAdd, count, onReset }: { records: RegistrationRecord[]; onAdd: (r: RegistrationRecord) => void; count: number; onReset: () => void }) {
  const t = useT();
  const next = `REG-${String(31 + count).padStart(3, "0")}`;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const record = cleanRecords([{ ...form, id: next }]).records[0];
    const found = validate([...records, record]).filter((i) => i.row === records.length + 1);
    setErrors(Object.fromEntries(found.map((i) => [i.field, i.detail])));
    setDone("");
    if (found.length) return document.getElementById(`new-${found[0].field}`)?.focus();
    onAdd(record);
    setForm(empty);
    setDone(m`${record.id} was added to the table.`);
  }
  const field = (key: Field, label: string, options?: string[], type = "text") => {
    const props = { id: `new-${key}`, className: "input", value: form[key], "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `new-${key}-error` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [key]: e.target.value })) };
    return (
      <div className="field">
        <label htmlFor={`new-${key}`}>{t(label)}</label>
        {options ? <select {...props}><option value="">{t("Choose")}</option>{options.map((o) => <option key={o}>{o}</option>)}</select> : <input {...props} type={type} autoComplete="off" />}
        {errors[key] && <p className="error" id={`new-${key}-error`}>{t(errors[key])}</p>}
      </div>
    );
  };
  return (
    <details>
      <summary>{t("Try adding a record")}</summary>
      <div>
        <p className="muted">{t("The same rules check your entry before it is saved. Use fictional details. Nothing leaves this page. To see the duplicate check, enter alya.ramadhan@example.com with Excel Basics.")}</p>
        <form className="tf-form" noValidate onSubmit={submit} aria-label={t("Add a record")}>
          <div className="pair">
            {field("name", "Full name")}{field("email", "Email")}{field("city", "City")}
            {field("course", "Course", COURSES)}{field("date", "Registered on", undefined, "date")}{field("status", "Status", RECORD_STATUSES)}
          </div>
          <div className="row">
            <button type="submit" className="btn primary">{t("Check and add")}</button>
            {count > 0 && <button type="button" className="btn" onClick={() => { onReset(); setDone("Added records were removed."); }}>{t("Remove added records")}</button>}
          </div>
          <p role="status">{t(done)}</p>
        </form>
      </div>
    </details>
  );
}
