import { PageHead } from "@/components/Page";
import type { Translate } from "@/lib/i18n";
import { Localized } from "@/components/Localized";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { toCard } from "@/lib/cards";
import { categories, projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Projects", "Case studies in technical writing, manual QA, Playwright automation, business analysis and data work.", "/projects");

function Body({ t }: { t: Translate }) {
  return (
    <div className="wrap">
      <PageHead title={t("Projects")}><p>{t("Each project has a label that says where it comes from. Portfolio simulations use a fictional product and were not made for a client.")}</p></PageHead>
      <ProjectBrowser projects={projects.map((p) => toCard(p, t))} categories={categories} />
    </div>
  );
}

export default function Page() {
  return <Localized title="Projects" page={(t) => <Body t={t} />} />;
}
