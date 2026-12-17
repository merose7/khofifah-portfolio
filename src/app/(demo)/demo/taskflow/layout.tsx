import { Suspense } from "react";
import { Frame } from "@/taskflow/Frame";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("TaskFlow demo", "A fictional task manager used as the test subject for the QA samples in this portfolio.", "/demo/taskflow");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Frame><Suspense>{children}</Suspense></Frame>;
}
