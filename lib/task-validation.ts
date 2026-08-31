import { z } from "zod";
import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_STATUSES,
  TASK_TITLE_MAX_LENGTH,
} from "../types/task";

const taskFieldsSchema = z.object({
  title: z
    .string({ error: "タイトルを入力してください。" })
    .trim()
    .min(1, "タイトルを入力してください。")
    .max(
      TASK_TITLE_MAX_LENGTH,
      `タイトルは${TASK_TITLE_MAX_LENGTH}文字以内で入力してください。`,
    ),
  description: z
    .string({ error: "説明は文字列で入力してください。" })
    .max(
      TASK_DESCRIPTION_MAX_LENGTH,
      `説明は${TASK_DESCRIPTION_MAX_LENGTH}文字以内で入力してください。`,
    )
    .default(""),
  status: z.enum(TASK_STATUSES, {
    error: "ステータスはTODO、DOING、DONEのいずれかを選択してください。",
  }).default("TODO"),
});

export const taskIdSchema = z.coerce
  .number({ error: "タスクIDが正しくありません。" })
  .int("タスクIDが正しくありません。")
  .positive("タスクIDが正しくありません。");

export const createTaskSchema = taskFieldsSchema;
export const updateTaskSchema = taskFieldsSchema.extend({
  id: taskIdSchema,
});
export const updateTaskStatusSchema = z.object({
  id: taskIdSchema,
  status: taskFieldsSchema.shape.status,
});
export const deleteTaskSchema = z.object({
  id: taskIdSchema,
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
