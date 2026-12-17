import { Localized } from "@/components/Localized";
import { NotFoundBody } from "@/components/NotFoundBody";
import { Shell } from "@/components/Shell";

export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <Shell><Localized title="Page not found" page={(t) => <NotFoundBody t={t} />} /></Shell>;
}
