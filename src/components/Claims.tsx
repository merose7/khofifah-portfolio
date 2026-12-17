"use client";
import Link from "next/link";
import { useState } from "react";
import type { Claim, Role } from "@/content/profile";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { LevelBadge } from "./LevelBadge";

/** The signature element: every claim is traced to evidence, like a requirements matrix. */
export function Claims({ claims, roles }: { claims: Claim[]; roles: readonly Role[] }) {
  const t = useT();
  const [role, setRole] = useState<Role | null>(null);
  const shown = claims.filter((c) => !role || c.roles.includes(role));
  return (
    <>
      <fieldset className="chips">
        <legend className="label" style={{ marginBottom: "0.5rem" }}>{t("Which role are you hiring for?")}</legend>
        <button type="button" className="chip" aria-pressed={!role} onClick={() => setRole(null)}>{t("All roles")}</button>
        {roles.map((r) => <button type="button" key={r} className="chip" aria-pressed={role === r} onClick={() => setRole(r)}>{t(r)}</button>)}
      </fieldset>
      <p role="status" className="sr-only">{t(m`${shown.length} of ${claims.length} claims shown`)}</p>
      <ul className="claims">
        {shown.map((c) => (
          <li key={c.id}>
            <span className="id">{c.id}</span>
            <div className="what"><strong>{c.text}</strong><LevelBadge level={c.level} label={t(c.level)} /></div>
            <ul aria-label={t(m`Evidence for ${c.id}`)}>{c.evidence.map((e) => <li key={e.href + e.label}><Link href={e.href}>{e.label}</Link></li>)}</ul>
          </li>
        ))}
      </ul>
    </>
  );
}
