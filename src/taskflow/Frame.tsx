"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { useLocalizedPage } from "@/components/LangSwitch";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useT } from "@/lib/language";
import { BUILDS, getState, resetData, setBuild, signOut, subscribe, type Build, type State } from "./store";

export const useTaskFlow = () => useSyncExternalStore<State | null>(subscribe, getState, () => null);

const TITLES = { en: "TaskFlow demo | Khofifah Dharmasari", id: "Demo TaskFlow | Khofifah Dharmasari" };
const BASE = "/demo/taskflow";
const links = [
  { href: `${BASE}/dashboard`, label: "Dashboard" },
  { href: `${BASE}/projects`, label: "Projects" },
  { href: `${BASE}/tasks`, label: "Tasks" },
];

export function Frame({ children }: { children: React.ReactNode }) {
  const t = useT();
  const state = useTaskFlow();
  useLocalizedPage(TITLES);
  const path = usePathname();
  const router = useRouter();
  const isLogin = path === BASE;
  const blocked = state !== null && !state.user && !isLogin;

  useEffect(() => {
    if (blocked) router.replace(BASE);
  }, [blocked, router]);

  return (
    <>
      <div className="tf-banner" role="region" aria-label={t("Demo controls")}>
        <Link href="/qa-testing">{t("Back to portfolio")}</Link>
        <span>{t("Fictional demo. Data stays in this browser tab.")}</span>
        <div className="field">
          <label htmlFor="tf-build">{t("Build")}</label>
          <select id="tf-build" className="input" value={state?.build ?? "1.1.0"} onChange={(e) => setBuild(e.target.value as Build)}>
            {BUILDS.map((b) => (
              <option key={b} value={b}>{t(b === "1.0.0" ? "1.0.0 (seeded defects)" : "1.1.0 (fixed)")}</option>
            ))}
          </select>
        </div>
        <button type="button" className="btn quiet sm" onClick={resetData}><Icon name="reset" />{t("Reset data")}</button>
      </div>
      <header className="tf-bar">
        <span className="tf-logo"><Icon name="tick" />TaskFlow</span>
        {state?.user && !isLogin ? (
          <>
            <nav aria-label="TaskFlow">
              {links.map((l) => (
                <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{t(l.label)}</Link>
              ))}
            </nav>
            <button type="button" className="btn sm" onClick={() => { signOut(); router.push(BASE); }}><Icon name="out" />{t("Sign out")}</button>
          </>
        ) : (
          <span style={{ marginRight: "auto" }} />
        )}
        <LanguageToggle />
        <ThemeToggle compact />
      </header>
      <main className="tf-main" id="main">
        {state === null || blocked ? <p role="status">{t("Loading…")}</p> : children}
      </main>
    </>
  );
}
