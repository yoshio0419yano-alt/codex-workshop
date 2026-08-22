import { describe, expect, it } from "vitest";
import { filterTasksByStatus, normalizeTaskTitle } from "../lib/task-utils";
import { mockTasks } from "../lib/mock-tasks";

describe("task-utils", () => {
  it("filters tasks by status", () => {
    expect(filterTasksByStatus(mockTasks, "TODO")).toHaveLength(1);
  });

  it("normalizes spaces in a title", () => {
    expect(normalizeTaskTitle("  Add   tests  ")).toBe("Add tests");
  });
});
