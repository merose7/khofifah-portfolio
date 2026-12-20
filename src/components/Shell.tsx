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
          const under = (href: string) => path === href || path.startsWith(`${href}/`);
          const within = !exact && ((item.href !== "/" && under(item.href)) || (item.within ?? []).some(under));
          return (
            <li key={item.href}>
              <Link href={item.href} aria-current={exact ? "page" : within ? "true" : undefined} onClick={onNavigate}>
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

/** GitHub and LinkedIn, in that order. A profile that is not set in site.ts is left out. */
function SocialLinks({ withText = false }: { withText?: boolean }) {
  const t = useT();
  const links = [
    { name: "GitHub", icon: "github", href: site.github },
    { name: "LinkedIn", icon: "linkedin", href: site.linkedin },
  ] as const;
  return (
    <ul className="social">
      {links.filter((l) => l.href).map((l) => (
        <li key={l.name}>
          <a href={l.href!} target="_blank" rel="noopener noreferrer" title={l.name} aria-label={withText ? undefined : `${l.name} (${t("opens in a new tab")})`} className={withText ? undefined : "btn quiet square"}>
            <Icon name={l.icon} />
            {withText && <>{l.name}<span className="sr-only"> ({t("opens in a new tab")})</span></>}
          </a>
        </li>
      ))}
    </ul>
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
        <div className="topbar-in">
          <Brand />
          <div className="topbar-nav">
            <NavLinks label={t("Main")} />
            <SocialLinks />
          </div>
          <div className="topbar-tools">
            <ThemeToggle compact />
            <LanguageToggle />
            <button type="button" className="btn quiet square menu-btn" aria-label={t("Open menu")} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      <dialog ref={drawer} className="drawer" aria-label={t("Menu")} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-head">
          <strong>{t("Menu")}</strong>
          <button type="button" className="btn quiet square" aria-label={t("Close menu")} onClick={close}><Icon name="close" /></button>
        </div>
        <NavLinks label={t("Mobile")} onNavigate={close} />
        <div className="drawer-foot nav">
          <SocialLinks withText />
        </div>
      </dialog>
      <div className="shell">
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <footer className="foot">
          <div>
            <p>{t("Demo applications, documents and datasets on this site are fictional samples. The site and its samples were built with AI coding tools.")}</p>
            <p><Link href="/contact">{t("Contact")}</Link></p>
          </div>
        </footer>
      </div>
    </>
  );
}
