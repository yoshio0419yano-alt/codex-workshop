import type { Task } from "@/types/task";

export function TaskCard({ task }: { task: Task }) {
  return (
    <article className="task-card">
      <div className="task-top">
        <div className="task-title">{task.title}</div>
        <span className="badge">{task.status}</span>
      </div>
      <div>{task.description}</div>
      <div className="task-meta">Created: {task.createdAt}</div>
    </article>
  );
}
