import Link from "next/link";
import type { Task } from "@/types/task";
import { formatTaskDate } from "@/lib/task-utils";
import { TaskActions } from "@/components/task-actions";

export function TaskCard({ task }: { task: Task }) {
  return (
    <article className="task-card">
      <div className="task-top">
        <div className="task-title">{task.title}</div>
        <span className="badge">{task.status}</span>
      </div>
      <div>{task.description}</div>
      <div className="task-meta">Created: {formatTaskDate(task.createdAt)}</div>
      <div className="task-card-footer">
        <Link className="button secondary" href={`/tasks/${task.id}/edit`}>
          Edit
        </Link>
        <TaskActions
          taskId={task.id}
          taskTitle={task.title}
          currentStatus={task.status}
        />
      </div>
    </article>
  );
}
