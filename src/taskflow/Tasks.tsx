"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { m } from "@/lib/i18n";
import { useT } from "@/lib/language";
import { useTaskFlow } from "./Frame";
import {
  clearFilters, createTask, dateFromToday, deleteTask, filterTasks, NO_FILTERS, PRIORITIES, projects, STATUSES, taskToDelete,
  updateTask, validateTask, type Build, type Filters, type Task, type TaskErrors, type TaskInput,
} from "./store";

type Load = "loading" | "error" | "ready";
const tone = { High: "red", Medium: "amber", Low: "" } as const;
const statusTone = { "To do": "", "In progress": "blue", Done: "green" } as const;

function Dialog({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!el.open) el.showModal();
  }, []);
  return <dialog ref={ref} className="dialog" aria-label={label} onClose={onClose}>{children}</dialog>;
}

function TaskForm({ task, projectId, build, onClose }: { task?: Task; projectId: string; build: Build; onClose: (message?: string) => void }) {
  const tr = useT();
  const [form, setForm] = useState<TaskInput>(
    task ?? { title: "", description: "", projectId, status: "To do", priority: "Medium", dueDate: "" },
  );
  const [errors, setErrors] = useState<TaskErrors>({});
  const set = <K extends keyof TaskInput>(key: K, value: TaskInput[K]) => setForm((f) => ({ ...f, [key]: value }));

  // BUG-006 (1.0.0): errors are shown on screen but not linked to their fields.
  const a11y = (key: keyof TaskInput) =>
    build === "1.0.0" ? {} : { "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-error` : undefined };
  const error = (key: keyof TaskInput) => errors[key] && <p className="error" id={`${key}-error`}>{tr(errors[key])}</p>;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next = validateTask(form, build);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) return document.getElementById(first)?.focus();
    if (task) updateTask(task.id, form);
    else createTask(form);
    onClose(task ? "Task saved." : "Task added.");
  }

  return (
    <form className="tf-form" noValidate onSubmit={submit}>
      <h2>{tr(task ? "Edit task" : "Add task")}</h2>
      <div className="field">
        <label htmlFor="title">{tr("Title")}</label>
        <input id="title" className="input" value={form.title} onChange={(e) => set("title", e.target.value)} {...a11y("title")} />
        {error("title")}
      </div>
      <div className="field">
        <label htmlFor="description">{tr("Description (optional)")}</label>
        <textarea id="description" className="input" rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} {...a11y("description")} />
        {error("description")}
      </div>
      <div className="pair">
        <div className="field">
          <label htmlFor="projectId">{tr("Project")}</label>
          <select id="projectId" className="input" value={form.projectId} onChange={(e) => set("projectId", e.target.value)} {...a11y("projectId")}>
            <option value="">{tr("Choose a project")}</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          {error("projectId")}
        </div>
        <div className="field">
          <label htmlFor="dueDate">{tr("Due date")}</label>
          <input id="dueDate" className="input" type="date" value={form.dueDate} onChange={(e) => set("dueDate", e.target.value)} {...a11y("dueDate")} />
          {error("dueDate")}
        </div>
        <div className="field">
          <label htmlFor="status">{tr("Status")}</label>
          <select id="status" className="input" value={form.status} onChange={(e) => set("status", e.target.value as Task["status"])}>
            {STATUSES.map((s) => <option key={s} value={s}>{tr(s)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="priority">{tr("Priority")}</label>
          <select id="priority" className="input" value={form.priority} onChange={(e) => set("priority", e.target.value as Task["priority"])}>
            {PRIORITIES.map((s) => <option key={s} value={s}>{tr(s)}</option>)}
          </select>
        </div>
      </div>
      <div className="row">
        <button className="btn primary" type="submit">{tr(task ? "Save task" : "Add task")}</button>
        <button className="btn" type="button" onClick={() => onClose()}>{tr("Cancel")}</button>
      </div>
    </form>
  );
}

export function Tasks() {
  const tr = useT();
  const { tasks, build } = useTaskFlow()!;
  const params = useSearchParams();
  const [load, setLoad] = useState<Load>("loading");
  const [attempt, setAttempt] = useState(0);
  const [filters, setFilters] = useState<Filters>({ ...NO_FILTERS, projectId: params.get("project") ?? "" });
  const [editing, setEditing] = useState<Task | "new" | null>(null);
  const [deleting, setDeleting] = useState<{ row: number; task: Task } | null>(null);
  const [message, setMessage] = useState("");
  const fails = params.get("simulate") === "error" && attempt === 0;

  // A short delay stands in for a network request, so the loading state can be tested.
  useEffect(() => {
    const timer = setTimeout(() => setLoad(fails ? "error" : "ready"), 250);
    return () => clearTimeout(timer);
  }, [fails, attempt]);

  if (load === "loading") return <><h1>{tr("Tasks")}</h1><p role="status">{tr("Loading tasks…")}</p></>;
  if (load === "error")
    return (
      <>
        <h1>{tr("Tasks")}</h1>
        <div className="empty" role="alert">
          <h2 style={{ fontSize: "1.15rem" }}>{tr("Tasks could not be loaded")}</h2>
          <p>{tr("Try again. Your saved tasks are not affected.")}</p>
          <button type="button" className="btn" onClick={() => { setLoad("loading"); setAttempt(1); }}>{tr("Try again")}</button>
        </div>
      </>
    );

  const visible = filterTasks(tasks, filters, build);
  const today = dateFromToday(0);
  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>{tr("Tasks")}</h1>
        <button type="button" className="btn primary" onClick={() => setEditing("new")}><Icon name="plus" />{tr("Add task")}</button>
      </div>
      <div className="toolbar" role="search" aria-label={tr("Filter tasks")}>
        <div className="field grow">
          <label htmlFor="q">{tr("Search by title")}</label>
          <input id="q" type="search" className="input" value={filters.query} onChange={(e) => set({ query: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="f-status">{tr("Filter by status")}</label>
          <select id="f-status" className="input" value={filters.status} onChange={(e) => set({ status: e.target.value as Filters["status"] })}>
            <option value="">{tr("All statuses")}</option>
            {STATUSES.map((s) => <option key={s} value={s}>{tr(s)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-priority">{tr("Filter by priority")}</label>
          <select id="f-priority" className="input" value={filters.priority} onChange={(e) => set({ priority: e.target.value as Filters["priority"] })}>
            <option value="">{tr("All priorities")}</option>
            {PRIORITIES.map((s) => <option key={s} value={s}>{tr(s)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-project">{tr("Filter by project")}</label>
          <select id="f-project" className="input" value={filters.projectId} onChange={(e) => set({ projectId: e.target.value })}>
            <option value="">{tr("All projects")}</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <button type="button" className="btn" onClick={() => setFilters((f) => clearFilters(f, build))}>{tr("Clear filters")}</button>
      </div>
      <p role="status" aria-live="polite">{message && `${tr(message)} `}{tr(m`Showing ${visible.length} of ${tasks.length} tasks.`)}</p>
      {visible.length === 0 ? (
        <div className="empty">
          <h2 style={{ fontSize: "1.15rem" }}>{tr("No tasks found")}</h2>
          <p>{tr(tasks.length ? "Change the search text or clear the filters." : "Add your first task to get started.")}</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th scope="col">ID</th><th scope="col">{tr("Title")}</th><th scope="col">{tr("Project")}</th><th scope="col">{tr("Status")}</th><th scope="col">{tr("Priority")}</th><th scope="col">{tr("Due")}</th><th scope="col">{tr("Actions")}</th></tr>
            </thead>
            <tbody>
              {visible.map((t, row) => (
                <tr key={t.id} data-testid="task-row">
                  <td className="nowrap">{t.id}</td>
                  <td style={{ overflowWrap: "anywhere", minWidth: "12rem" }}>{t.title}</td>
                  <td>{projects.find((p) => p.id === t.projectId)?.name}</td>
                  <td><span className={`badge ${statusTone[t.status]}`}>{tr(t.status)}</span></td>
                  <td><span className={`badge ${tone[t.priority]}`}>{tr(t.priority)}</span></td>
                  <td className="nowrap">{t.dueDate}{t.status !== "Done" && t.dueDate < today && <><br /><span className="error">{tr("Overdue")}</span></>}</td>
                  <td>
                    <div className="row" style={{ gap: "0.3rem", flexWrap: "nowrap" }}>
                      <button type="button" className="btn sm" aria-label={tr(m`Edit ${t.title}`)} onClick={() => setEditing(t)}><Icon name="edit" /></button>
                      <button type="button" className="btn sm" aria-label={tr(m`Delete ${t.title}`)} onClick={() => setDeleting({ row, task: t })}><Icon name="trash" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && (
        <Dialog label={tr(editing === "new" ? "Add task" : "Edit task")} onClose={() => setEditing(null)}>
          <TaskForm task={editing === "new" ? undefined : editing} projectId={filters.projectId} build={build} onClose={(m) => { setEditing(null); if (m) setMessage(m); }} />
        </Dialog>
      )}
      {deleting && (
        <Dialog label={tr("Delete task")} onClose={() => setDeleting(null)}>
          <div className="tf-form">
            <h2>{tr("Delete this task?")}</h2>
            <p>{tr(m`“${deleting.task.title}” will be removed. This cannot be undone.`)}</p>
            <div className="row">
              <button type="button" className="btn danger" onClick={() => {
                deleteTask(taskToDelete(tasks, visible, deleting.row, build).id);
                setDeleting(null);
                setMessage("Task deleted.");
              }}>{tr("Delete task")}</button>
              <button type="button" className="btn" onClick={() => setDeleting(null)}>{tr("Cancel")}</button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
