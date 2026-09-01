import { notFound } from "next/navigation";
import { updateTaskAction } from "@/app/tasks/actions";
import { TaskForm } from "@/components/task-form";
import { taskIdSchema } from "@/lib/task-validation";
import { getTaskById } from "@/lib/tasks";

type EditTaskPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditTaskPage({ params }: EditTaskPageProps) {
  const { id } = await params;
  const idResult = taskIdSchema.safeParse(id);

  if (!idResult.success) {
    notFound();
  }

  const task = await getTaskById(idResult.data);
  if (!task) {
    notFound();
  }

  const action = updateTaskAction.bind(null, task.id);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Edit Task</h1>
          <p>タスクの内容とステータスを更新します。</p>
        </div>
      </div>
      <div className="form-card">
        <TaskForm
          action={action}
          initialValues={{
            title: task.title,
            description: task.description,
            status: task.status,
          }}
          submitLabel="Update"
        />
      </div>
    </>
  );
}
