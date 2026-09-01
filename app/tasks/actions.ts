"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteTask,
  insertTask,
  updateTask,
  updateTaskStatus,
} from "../../lib/tasks";
import {
  createTaskSchema,
  deleteTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
} from "../../lib/task-validation";

export type TaskActionState = {
  errors?: {
    title?: string[];
    description?: string[];
    status?: string[];
  };
  message?: string;
};

export type CreateTaskActionState = TaskActionState;

function getSafeErrorCode(error: unknown): string {
  if (
    error instanceof Error
    && error.message.startsWith("DATABASE_URL is not configured")
  ) {
    return "DATABASE_URL_NOT_CONFIGURED";
  }

  if (typeof error === "object" && error !== null && "code" in error) {
    const code = error.code;
    if (
      typeof code === "string"
      && code.length <= 32
      && /^[A-Z0-9_]+$/i.test(code)
    ) {
      return code;
    }
  }

  return "UNKNOWN";
}

function taskFieldsFrom(formData: FormData) {
  return {
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    status: formData.get("status") ?? "TODO",
  };
}

function mutationFailure(actionName: string, error: unknown): TaskActionState {
  const errorCode = getSafeErrorCode(error);
  console.error(`[${actionName}] Task mutation failed. code=${errorCode}`);

  return {
    message: `タスクを保存できませんでした（エラーコード: ${errorCode}）。設定とサーバーログを確認してください。`,
  };
}

export async function createTaskAction(
  _previousState: CreateTaskActionState,
  formData: FormData,
): Promise<CreateTaskActionState> {
  const result = createTaskSchema.safeParse(taskFieldsFrom(formData));

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      message: "入力内容を確認してください。",
    };
  }

  try {
    await insertTask(result.data);
  } catch (error) {
    return mutationFailure("createTaskAction", error);
  }

  revalidatePath("/tasks");
  redirect("/tasks");
}

export async function updateTaskAction(
  taskId: number,
  _previousState: TaskActionState,
  formData: FormData,
): Promise<TaskActionState> {
  const result = updateTaskSchema.safeParse({
    id: taskId,
    ...taskFieldsFrom(formData),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      message: "入力内容を確認してください。",
    };
  }

  try {
    if (!await updateTask(result.data)) {
      return { message: "対象のタスクが見つかりません。既に削除された可能性があります。" };
    }
  } catch (error) {
    return mutationFailure("updateTaskAction", error);
  }

  revalidatePath("/tasks");
  redirect("/tasks");
}

export async function changeTaskStatusAction(
  taskId: number,
  _previousState: TaskActionState,
  formData: FormData,
): Promise<TaskActionState> {
  const result = updateTaskStatusSchema.safeParse({
    id: taskId,
    status: formData.get("status"),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      message: "入力内容を確認してください。",
    };
  }

  try {
    if (!await updateTaskStatus(result.data.id, result.data.status)) {
      return { message: "対象のタスクが見つかりません。ページを再読み込みしてください。" };
    }
  } catch (error) {
    return mutationFailure("changeTaskStatusAction", error);
  }

  revalidatePath("/tasks");
  return { message: "ステータスを更新しました。" };
}

export async function deleteTaskAction(
  taskId: number,
  _previousState: TaskActionState,
  _formData: FormData,
): Promise<TaskActionState> {
  void _previousState;
  void _formData;

  const result = deleteTaskSchema.safeParse({ id: taskId });

  if (!result.success) {
    return { message: "タスクIDが正しくありません。" };
  }

  try {
    if (!await deleteTask(result.data.id)) {
      return { message: "対象のタスクは既に削除されています。" };
    }
  } catch (error) {
    return mutationFailure("deleteTaskAction", error);
  }

  revalidatePath("/tasks");
  return {};
}
