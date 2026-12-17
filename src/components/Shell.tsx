"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav } from "@/content/nav";
import { site } from "@/content/site";
import { useT } from "@/lib/language";
import { Icon, type IconName } from "./Icon";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

function NavLinks({ label, onNavigate }: { label: string; onNavigate?: () => void }) {
  const path = usePathname();
  const t = useT();
  return (
    <nav className="nav" aria-label={label}>
      <ul>
        {nav.map((item) => {
          const exact = path === item.href;
          const within = item.href !== "/" && path.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link href={item.href} className={item.child ? "child" : undefined} aria-current={exact ? "page" : within ? "true" : undefined} onClick={onNavigate}>
                <Icon name={item.icon as IconName} />
                {t(item.label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const Brand = () => (
  <Link href="/" className="brand">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/icon.svg" alt="" width={34} height={34} />
    {site.name}
  </Link>
);

export function Shell({ children }: { children: React.ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const t = useT();
  const close = () => drawer.current?.close();

  useEffect(() => {
    drawer.current?.close();
  }, [path]);

  return (
    <>
      <a className="skip" href="#main">{t("Skip to content")}</a>
      <header className="topbar">
        <Brand />
        <div className="row" style={{ gap: 0, flexWrap: "nowrap" }}>
          <LanguageToggle />
          <ThemeToggle compact />
          <button type="button" className="btn quiet square" aria-label={t("Open menu")} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <dialog ref={drawer} className="drawer" aria-label={t("Menu")} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-head">
          <strong>{t("Menu")}</strong>
          <button type="button" className="btn quiet square" aria-label={t("Close menu")} onClick={close}><Icon name="close" /></button>
        </div>
        <NavLinks label={t("Mobile")} onNavigate={close} />
      </dialog>
      <div className="shell">
        <header className="side">
          <Brand />
          <NavLinks label={t("Main")} />
          <div className="side-foot">
            <a className="btn sm primary" href={site.cv} hrefLang="en" download><Icon name="download" />{t("Download CV")}</a>
            <div className="row prefs">
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
        </header>
        <div className="main">
          <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
          <footer className="foot">
            <div>
              <p>{t("Demo applications, documents and datasets on this site are fictional samples. The site and its samples were built with AI coding tools.")}</p>
              <p><Link href="/contact">{t("Contact")}</Link></p>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
