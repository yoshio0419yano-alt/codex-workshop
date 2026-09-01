import { connection } from "next/server";
import { getSql } from "./db";
import type { CreateTaskInput, UpdateTaskInput } from "./task-validation";
import { TASK_STATUSES, type Task, type TaskStatus } from "../types/task";

export type TaskRow = {
  id: unknown;
  title: unknown;
  description: unknown;
  status: unknown;
  created_at: unknown;
  updated_at: unknown;
};

const taskStatuses = new Set<TaskStatus>(TASK_STATUSES);

function isTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === "string" && taskStatuses.has(value as TaskStatus);
}

function toIsoString(value: unknown, columnName: string): string {
  if (!(typeof value === "string" || value instanceof Date)) {
    throw new Error(`Invalid ${columnName} returned from the database`);
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ${columnName} returned from the database`);
  }

  return date.toISOString();
}

export function mapTaskRow(row: TaskRow): Task {
  if (typeof row.id !== "number" || !Number.isInteger(row.id) || row.id <= 0) {
    throw new Error("Invalid task id returned from the database");
  }
  if (typeof row.title !== "string") {
    throw new Error("Invalid task title returned from the database");
  }
  if (typeof row.description !== "string") {
    throw new Error("Invalid task description returned from the database");
  }
  if (!isTaskStatus(row.status)) {
    throw new Error("Invalid task status returned from the database");
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: row.status,
    createdAt: toIsoString(row.created_at, "created_at"),
    updatedAt: toIsoString(row.updated_at, "updated_at"),
  };
}

export async function getTasks(): Promise<Task[]> {
  await connection();

  const sql = getSql();
  const rows = await sql`
    SELECT id, title, description, status, created_at, updated_at
    FROM tasks
    ORDER BY created_at DESC, id DESC
  `;

  return rows.map((row) => mapTaskRow(row as TaskRow));
}

export async function getTaskById(id: number): Promise<Task | null> {
  await connection();

  const sql = getSql();
  const rows = await sql`
    SELECT id, title, description, status, created_at, updated_at
    FROM tasks
    WHERE id = ${id}
  `;

  const row = rows[0];
  return row ? mapTaskRow(row as TaskRow) : null;
}

export async function insertTask(input: CreateTaskInput): Promise<void> {
  const sql = getSql();

  await sql`
    INSERT INTO tasks (title, description, status)
    VALUES (${input.title}, ${input.description}, ${input.status})
  `;
}

export async function updateTask(input: UpdateTaskInput): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    UPDATE tasks
    SET
      title = ${input.title},
      description = ${input.description},
      status = ${input.status},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${input.id}
    RETURNING id
  `;

  return rows.length > 0;
}

export async function updateTaskStatus(
  id: number,
  status: TaskStatus,
): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    UPDATE tasks
    SET status = ${status}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}

export async function deleteTask(id: number): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    DELETE FROM tasks
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}
