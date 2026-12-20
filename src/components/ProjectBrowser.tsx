"use client";
import { useState } from "react";
import type { CardData } from "@/lib/cards";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { ProjectCard } from "./ProjectCard";

/** `level` is the heading level of the cards: 2 on the Projects page, 3 inside a section of the Portfolio page. */
export function ProjectBrowser({ projects, categories, level = 2 }: { projects: CardData[]; categories: readonly string[]; level?: 2 | 3 }) {
  const Empty = level === 2 ? "h2" : "h3";
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const q = query.trim().toLowerCase();
  const shown = projects.filter((p) => (!category || p.categories.includes(category)) && (!q || [p.title, p.summary, t(p.origin), ...p.skills, ...p.tools, ...p.categories.map(t), p.search].join(" ").toLowerCase().includes(q)));
  const reset = () => { setQuery(""); setCategory(""); };
  return (
    <section className="section" aria-label={t("Project list")}>
      <div className="toolbar">
        <div className="field grow">
          <label htmlFor="project-search">{t("Search projects")}</label>
          <input id="project-search" className="input" type="search" placeholder={t("For example: Excel")} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <div className="chips" role="group" aria-label={t("Filter by category")}>
        <button type="button" className="chip" aria-pressed={!category} onClick={() => setCategory("")}>{t("All categories")}</button>
        {categories.map((c) => <button type="button" className="chip" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{t(c)}</button>)}
      </div>
      <p role="status" className="muted">{t(m`Showing ${shown.length} of ${projects.length} projects`)}</p>
      {shown.length ? (
        <div className="grid two">{shown.map((p) => <ProjectCard key={p.slug} p={p} level={level} />)}</div>
      ) : (
        <div className="empty"><Empty style={{ fontSize: "1.15rem" }}>{t("No projects found")}</Empty><p>{t("Try a different word or choose another category.")}</p><button type="button" className="btn" onClick={reset}>{t("Show all projects")}</button></div>
      )}
    </section>
  );
}
