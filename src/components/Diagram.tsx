/** Diagrams drawn as SVG from coordinates, so they follow the theme and stay sharp in print. */
import type { Translate } from "@/lib/i18n";

type Node = { x: number; y: number; w?: number; h?: number; kind?: "step" | "decision" | "end" | "case"; text: string[] };
type Edge = { d: string; label?: string; lx?: number; ly?: number; plain?: boolean; dashed?: boolean; anchor?: "start" | "middle" };
type Spec = { w: number; h: number; title: string; caption: string; nodes: Node[]; edges: Edge[]; extra?: (t: Translate) => React.ReactNode };

const T = ({ x, y, lines, bold }: { x: number; y: number; lines: string[]; bold?: boolean }) => (
  <text x={x} y={y - (lines.length - 1) * 9} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight={bold ? 700 : 500} fill="var(--text)">
    {lines.map((l, i) => <tspan key={l} x={x} dy={i ? 18 : 0}>{l}</tspan>)}
  </text>
);

function Shape({ n, t }: { n: Node; t: Translate }) {
  const { x, y, w = 170, h = 54, kind = "step" } = n;
  const common = { strokeWidth: 1.5 };
  return (
    <g>
      {kind === "decision" ? (
        <path d={`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`} fill="var(--amber-soft)" stroke="var(--amber)" {...common} />
      ) : kind === "case" ? (
        <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="var(--accent-soft)" stroke="var(--accent)" {...common} />
      ) : (
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={kind === "end" ? h / 2 : 5} fill={kind === "end" ? "var(--green-soft)" : "var(--accent-soft)"} stroke={kind === "end" ? "var(--green)" : "var(--accent)"} {...common} />
      )}
      <T x={x} y={y} lines={t(n.text.join("\n")).split("\n")} />
    </g>
  );
}

const actor = (x: number, y: number, label: string) => (
  <g stroke="var(--text)" strokeWidth="2" fill="none">
    <circle cx={x} cy={y} r="13" />
    <path d={`M${x} ${y + 13}v34M${x - 21} ${y + 26}h42M${x} ${y + 47}l-17 25M${x} ${y + 47}l17 25`} />
    <g stroke="none"><T x={x} y={y + 92} lines={[label]} bold /></g>
  </g>
);

const useCases = ["Sign in and out", "View dashboard", "View projects", "Add a task", "Edit a task", "Delete a task", "Search and filter tasks"];
const lifeline = (x: number) => <path key={x} d={`M${x} 66V392`} stroke="var(--border-strong)" strokeDasharray="5 5" />;

const specs: Record<string, Spec> = {
  "defect-flow": {
    w: 860, h: 400, title: "Defect process flowchart",
    caption: "Defect process from report to closure.",
    nodes: [
      { x: 110, y: 70, kind: "end", text: ["Problem found"] },
      { x: 320, y: 70, text: ["Write report"] },
      { x: 530, y: 70, text: ["Team review"] },
      { x: 740, y: 70, kind: "decision", w: 190, h: 100, text: ["Fix now?"] },
      { x: 740, y: 210, text: ["Fix defect and", "name the build"] },
      { x: 530, y: 210, text: ["Repeat the steps"] },
      { x: 320, y: 210, kind: "decision", w: 190, h: 100, text: ["Gone?"] },
      { x: 110, y: 210, kind: "end", text: ["Closed"] },
      { x: 530, y: 340, kind: "end", text: ["Deferred", "with a reason"] },
    ],
    edges: [
      { d: "M195 70H233" }, { d: "M405 70H443" }, { d: "M615 70H643" },
      { d: "M740 120V181", label: "Yes", lx: 750, ly: 148, anchor: "start" },
      { d: "M655 210H617" }, { d: "M445 210H417" },
      { d: "M225 210H197", label: "Yes", lx: 211, ly: 194 },
      { d: "M320 260V292H690V239", label: "No", lx: 330, ly: 278, anchor: "start" },
      { d: "M835 70H848V340H617", label: "No", lx: 842, ly: 54 },
    ],
  },
  "review-flow": {
    w: 860, h: 280, title: "Document review flowchart",
    caption: "Document review from draft to register.",
    nodes: [
      { x: 110, y: 70, kind: "end", text: ["Request"] },
      { x: 320, y: 70, text: ["Write draft"] },
      { x: 530, y: 70, text: ["Expert review"] },
      { x: 740, y: 70, kind: "decision", w: 190, h: 100, text: ["Correct?"] },
      { x: 740, y: 215, text: ["Check language", "and links"] },
      { x: 530, y: 215, text: ["Set version"] },
      { x: 320, y: 215, kind: "end", text: ["Add to register"] },
    ],
    edges: [
      { d: "M195 70H233" }, { d: "M405 70H443" }, { d: "M615 70H643" },
      { d: "M740 120V186", label: "Yes", lx: 750, ly: 150, anchor: "start" },
      { d: "M740 20V10H320V41", label: "No", lx: 752, ly: 12, anchor: "start" },
      { d: "M655 215H617" }, { d: "M445 215H407" },
    ],
  },
  "use-case": {
    w: 620, h: 500, title: "TaskFlow use case diagram",
    caption: "The team member can use seven functions of TaskFlow.",
    nodes: useCases.map((text, i) => ({ x: 430, y: 80 + i * 62, w: 250, h: 46, kind: "case" as const, text: [text] })),
    edges: useCases.map((_, i) => ({ d: `M112 245L305 ${80 + i * 62}`, plain: true })),
    extra: (t) => <><rect x="270" y="14" width="330" height="472" rx="6" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" /><T x={435} y={36} lines={["TaskFlow"]} bold />{actor(80, 205, t("Team member"))}</>,
  },
  "login-sequence": {
    w: 760, h: 410, title: "Sign-in sequence diagram",
    caption: "Sign-in with correct and incorrect details.",
    nodes: [{ x: 120, y: 40, text: ["Team member"] }, { x: 380, y: 40, text: ["Sign-in page"] }, { x: 640, y: 40, text: ["Store"] }],
    edges: [
      { d: "M120 110H378", label: "Enter details, select Sign in", lx: 250, ly: 97 },
      { d: "M380 150H638", label: "signIn(email, password)", lx: 510, ly: 137 },
      { d: "M640 215H382", label: "true", lx: 510, ly: 202, dashed: true },
      { d: "M380 250H122", label: "Open the dashboard", lx: 250, ly: 237, dashed: true },
      { d: "M640 325H382", label: "false", lx: 510, ly: 312, dashed: true },
      { d: "M380 360H122", label: "Show one error message", lx: 250, ly: 347, dashed: true },
    ],
    extra: (t) => <>{[120, 380, 640].map(lifeline)}<g fill="none" stroke="var(--border-strong)"><rect x="20" y="172" width="720" height="218" rx="4" /><path d="M20 282H740" strokeDasharray="6 5" /></g><g fontSize="14" fontWeight="700" fill="var(--muted)"><text x="30" y="192">{t("Details match")}</text><text x="30" y="302">{t("Otherwise")}</text></g></>,
  },
  "task-states": {
    w: 800, h: 220, title: "Task state diagram",
    caption: "Usual path of a task through its states.",
    nodes: [{ x: 180, y: 110, w: 130, text: ["To do"] }, { x: 410, y: 110, w: 130, text: ["In progress"] }, { x: 640, y: 110, w: 130, text: ["Done"] }],
    edges: [
      { d: "M48 110H113", label: "Add", lx: 80, ly: 96 },
      { d: "M245 110H343", label: "Start", lx: 294, ly: 96 },
      { d: "M475 110H573", label: "Finish", lx: 524, ly: 96 },
      { d: "M640 137V182H410V139", label: "Reopen", lx: 525, ly: 198 },
      { d: "M705 110H747", label: "Delete", lx: 728, ly: 88 },
    ],
    extra: () => <><circle cx="38" cy="110" r="9" fill="var(--text)" /><circle cx="762" cy="110" r="12" fill="none" stroke="var(--text)" strokeWidth="2" /><circle cx="762" cy="110" r="6" fill="var(--text)" /></>,
  },
};

export function Diagram({ id, t }: { id: string; t: Translate }) {
  const s = specs[id];
  if (!s) throw new Error(`Unknown diagram: ${id}`);
  const marker = `arrow-${id}`;
  return (
    <figure className="diagram">
      {/* Focusable so that keyboard users can scroll wide diagrams. */}
      <div tabIndex={0} role="group" aria-label={`${t(s.title)}, ${t("scrollable")}`}>
        <svg viewBox={`0 0 ${s.w} ${s.h}`} width={s.w} height={s.h} role="img" aria-label={`${t(s.title)}. ${t(s.caption)}`}>
          <defs>
            <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="var(--text)" />
            </marker>
          </defs>
          {s.extra?.(t)}
          {s.edges.map((e) => (
            <path key={e.d} d={e.d} fill="none" stroke={e.plain ? "var(--border-strong)" : "var(--text)"} strokeWidth="1.5" strokeDasharray={e.dashed ? "6 4" : undefined} markerEnd={e.plain ? undefined : `url(#${marker})`} />
          ))}
          {s.nodes.map((n) => <Shape key={n.text.join()} n={n} t={t} />)}
          {s.edges.filter((e) => e.label).map((e) => (
            <text key={e.d} x={e.lx} y={e.ly} textAnchor={e.anchor ?? "middle"} dominantBaseline="central" fontSize="14" fill="var(--text)">{t(e.label!)}</text>
          ))}
        </svg>
      </div>
      <figcaption>{t(s.caption)}</figcaption>
    </figure>
  );
}
