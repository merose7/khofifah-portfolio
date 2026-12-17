"use client";
import Link from "next/link";
import { useT } from "@/lib/language";
import { useTaskFlow } from "./Frame";
import { countOverdue, dateFromToday, STATUSES } from "./store";

export function Dashboard() {
  const t = useT();
  const state = useTaskFlow()!;
  const today = dateFromToday(0);
  const upcoming = state.tasks
    .filter((t) => t.status !== "Done" && t.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);
  return (
    <>
      <h1>{t("Dashboard")}</h1>
      <dl className="tiles">
        {STATUSES.map((s) => (
          <div className="tile" key={s} data-testid={`count-${s}`}>
            <dt>{t(s)}</dt>
            <dd>{state.tasks.filter((t) => t.status === s).length}</dd>
          </div>
        ))}
        <div className="tile" data-testid="count-Overdue">
          <dt>{t("Overdue")}</dt>
          <dd>{countOverdue(state.tasks, state.build)}</dd>
        </div>
      </dl>
      <section className="section" aria-labelledby="next-up">
        <h2 id="next-up">{t("Due next")}</h2>
        {upcoming.length ? (
          <ul className="lines">
            {upcoming.map((task) => (
              <li key={task.id}><span>{task.title}</span><span className="muted">{task.dueDate}</span></li>
            ))}
          </ul>
        ) : (
          <p className="muted">{t("Nothing is due. Add a task to plan ahead.")}</p>
        )}
        <p><Link href="/demo/taskflow/tasks">{t("See all tasks")}</Link></p>
      </section>
    </>
  );
}
