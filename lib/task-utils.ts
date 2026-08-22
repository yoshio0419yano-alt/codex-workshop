import type { Task, TaskStatus } from "../types/task";

export function filterTasksByStatus(tasks: Task[], status?: TaskStatus): Task[] {
  if (!status) return tasks;
  return tasks.filter((task) => task.status === status);
}

export function normalizeTaskTitle(title: string): string {
  return title.trim().replace(/\s+/g, " ");
}
