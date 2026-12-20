"use client";
import Link from "next/link";
import { useState } from "react";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { Icon } from "./Icon";

export type LibraryItem = { title: string; detail: string; category: string; href?: string; file?: string; /** Online copy outside this site, opened in a new tab. */ url?: string; /** English text of a translated item, so both languages can be searched. */ search?: string };

export function LibraryBrowser({ items }: { items: LibraryItem[] }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(items.map((i) => i.category))];
  const q = query.trim().toLowerCase();
  const shown = items.filter((i) => (!category || i.category === category) && (!q || `${i.title} ${i.detail} ${t(i.category)} ${i.search ?? ""}`.toLowerCase().includes(q)));
  return (
    <section className="section" aria-label={t("Document list")}>
      <div className="toolbar">
        <div className="field grow">
          <label htmlFor="doc-search">{t("Search documents")}</label>
          <input id="doc-search" className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="doc-category">{t("Category")}</label>
          <select id="doc-category" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">{t("All categories")}</option>
            {categories.map((c) => <option key={c} value={c}>{t(c)}</option>)}
          </select>
        </div>
      </div>
      <p role="status" className="muted">{t(m`Showing ${shown.length} of ${items.length} documents`)}</p>
      {shown.length ? (
        <ul className="lines">
          {shown.map((i) => (
            <li key={i.title + i.detail}>
              <div>
                <strong>{i.href ? <Link href={i.href}>{i.title}</Link> : i.title}</strong>
                <p className="muted small">{t(i.category)}. {i.detail}</p>
              </div>
              {i.file ? (
                <a className="btn sm" href={i.file} download><Icon name="download" />{t("Download")}<span className="sr-only"> {i.title}</span></a>
              ) : i.url ? (
                <a className="btn sm" href={i.url} target="_blank" rel="noopener noreferrer"><Icon name="external" />{t("View certificate")}<span className="sr-only"> {i.title} ({t("opens in a new tab")})</span></a>
              ) : (
                <span className="badge outline"><Icon name="none" />{t("Certificate not added yet")}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty"><h2 style={{ fontSize: "1.15rem" }}>{t("No documents found")}</h2><p>{t("Try a different word or category.")}</p><button type="button" className="btn" onClick={() => { setQuery(""); setCategory(""); }}>{t("Show all documents")}</button></div>
      )}
    </section>
  );
}
