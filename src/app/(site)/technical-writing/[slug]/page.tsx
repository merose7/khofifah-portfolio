import { DocPage } from "@/components/DocPage";
import { Localized } from "@/components/Localized";
import { findDoc, writingDocs } from "@/content/docs";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => writingDocs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const doc = findDoc((await params).slug);
  return pageMeta(doc.title, doc.purpose, `/technical-writing/${doc.slug}`);
}

export default async function Page({ params }: Props) {
  const doc = findDoc((await params).slug);
  return <Localized title={doc.title} page={(t) => <DocPage doc={doc} t={t} back={{ href: "/technical-writing", label: "Technical Writing" }} />} />;
}
