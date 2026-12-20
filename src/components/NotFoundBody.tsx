import Link from "next/link";
import type { Translate } from "@/lib/i18n";

export const NotFoundBody = ({ t }: { t: Translate }) => (
  <div className="wrap">
    <div className="page-head"><h1>{t("Page not found")}</h1><p className="lead">{t("The address may be misspelled, or the page may have moved.")}</p></div>
    <div className="row"><Link className="btn primary" href="/">{t("Go to the home page")}</Link><Link className="btn" href="/portfolio#projects">{t("View projects")}</Link></div>
  </div>
);
