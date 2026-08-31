import Link from "next/link";
import { TaskCard } from "@/components/task-card";
import { getTasks } from "@/lib/tasks";

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p>Neon PostgreSQLに保存されたタスクを表示しています。</p>
        </div>
        <Link className="button" href="/tasks/new">New Task</Link>
      </div>
      <section className="task-grid" aria-label="Task list">
        {tasks.length === 0
          ? <p>タスクがありません。</p>
          : tasks.map((task) => <TaskCard key={task.id} task={task} />)}
      </section>
    </>
  );
}
