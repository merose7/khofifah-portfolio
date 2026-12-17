import type { Outcome } from "@/lib/results";
import { Icon, type IconName } from "./Icon";

const look: Record<string, [string, IconName]> = {
  Passed: ["green", "pass"], "All passed": ["green", "pass"], Closed: ["green", "pass"],
  Failed: ["red", "fail"], Reopened: ["red", "fail"], "Not executed yet": ["outline", "none"],
};
export const isStatus = (s: string): s is Outcome => s in look;

export function StatusBadge({ status, label = status }: { status: string; label?: string }) {
  const [tone, icon] = look[status] ?? ["outline", "none"];
  return <span className={`badge ${tone}`}><Icon name={icon} />{label}</span>;
}

/** Says where a piece of evidence comes from. Used on every project. */
export function OriginBadge({ origin, label = origin }: { origin: string; label?: string }) {
  return <span className={`badge ${origin === "Professional Experience" ? "green" : "blue"}`}>{label}</span>;
}
