"use client";
import Link from "next/link";
import type { CardData } from "@/lib/cards";
import { useT } from "@/lib/language";
import { OriginBadge } from "./Badges";

export function ProjectCard({ p, level = 3 }: { p: CardData; level?: 2 | 3 }) {
  const t = useT();
  return (
    <article className="card link">
      <div className="row" style={{ gap: "0.4rem" }}><OriginBadge origin={p.origin} label={t(p.origin)} /></div>
      <h3 aria-level={level} role="heading"><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
      <p>{p.summary}</p>
      <ul className="taglist" aria-label={t("Skills shown")}>{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
      <p className="small"><span className="sr-only">{t("Categories and tools:")} </span>{p.categories.map(t).join(", ")}. {t("Tools")}: {p.tools.join(", ")}.</p>
      <span className="more" aria-hidden="true" style={{ color: "var(--accent)" }}>{t("View case study")}</span>
    </article>
  );
}
