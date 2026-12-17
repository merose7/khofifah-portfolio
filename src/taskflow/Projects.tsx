"use client";
import Link from "next/link";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { useTaskFlow } from "./Frame";
import { projects } from "./store";

export function Projects() {
  const t = useT();
  const state = useTaskFlow()!;
  return (
    <>
      <h1>{t("Projects")}</h1>
      <ul className="grid" style={{ listStyle: "none", padding: 0 }}>
        {projects.map((p) => {
          const tasks = state.tasks.filter((x) => x.projectId === p.id);
          const done = tasks.filter((x) => x.status === "Done").length;
          return (
            <li className="card" key={p.id}>
              <h2 style={{ fontSize: "1.2rem" }}>{p.name}</h2>
              <p>{t(p.description)}</p>
              <div className="progress" aria-hidden="true"><span style={{ width: `${tasks.length ? (done / tasks.length) * 100 : 0}%` }} /></div>
              <p>{t(m`${done} of ${tasks.length} tasks done`)}</p>
              <Link href={`/demo/taskflow/tasks?project=${p.id}`}>{t("View tasks")}<span className="sr-only"> {t(m`for ${p.name}`)}</span></Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
