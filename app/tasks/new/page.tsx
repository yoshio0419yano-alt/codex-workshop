import { TaskForm } from "@/components/task-form";

export default function NewTaskPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>New Task</h1>
          <p>新しいタスクを登録します。</p>
        </div>
      </div>
      <div className="form-card">
        <TaskForm />
      </div>
    </>
  );
}
