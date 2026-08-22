import Link from "next/link";
import { TaskCard } from "@/components/task-card";
import { mockTasks } from "@/lib/mock-tasks";

export default function TasksPage() {
  // WORKSHOP TODO [Chapter 4]: Replace mockTasks with data loaded from Neon PostgreSQL.
  const tasks = mockTasks;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p>現在はモックデータを表示しています。</p>
        </div>
        <Link className="button" href="/tasks/new">New Task</Link>
      </div>
      <div className="todo-box">
        <strong>Workshop TODO:</strong> Chapter 4でNeonから取得する実装へ置き換えます。
      </div>
      <section className="task-grid" aria-label="Task list">
        {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
      </section>
    </>
  );
}
