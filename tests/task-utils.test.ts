import { describe, expect, it } from "vitest";
import { filterTasksByStatus, formatTaskDate, normalizeTaskTitle } from "../lib/task-utils";
import { mockTasks } from "../lib/mock-tasks";

describe("task-utils", () => {
  it("filters tasks by status", () => {
    expect(filterTasksByStatus(mockTasks, "TODO")).toHaveLength(1);
  });

  it("normalizes spaces in a title", () => {
    expect(normalizeTaskTitle("  Add   tests  ")).toBe("Add tests");
  });

  it("formats a task timestamp in the workshop timezone", () => {
    expect(formatTaskDate("2026-08-19T15:00:00.000Z")).toBe("2026-08-20");
  });

  it("rejects an invalid task date", () => {
    expect(() => formatTaskDate("not-a-date")).toThrow("Invalid task date");
  });
});
