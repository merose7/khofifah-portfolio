import { DocPage } from "@/components/DocPage";
import { Localized } from "@/components/Localized";
import { findDoc, qaDocs } from "@/content/docs";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => qaDocs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const doc = findDoc((await params).slug);
  return pageMeta(doc.title, doc.purpose, `/qa-testing/${doc.slug}`);
}

export default async function Page({ params }: Props) {
  const doc = findDoc((await params).slug);
  return <Localized title={doc.title} page={(t) => <DocPage doc={doc} t={t} back={{ href: "/qa-testing", label: "QA & Testing" }} />} />;
}
