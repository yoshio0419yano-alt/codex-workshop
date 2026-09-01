import { describe, expect, it } from "vitest";
import {
  createTaskSchema,
  deleteTaskSchema,
  taskIdSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
} from "../lib/task-validation";
import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_TITLE_MAX_LENGTH,
} from "../types/task";

describe("createTaskSchema", () => {
  it("trims a valid title and applies defaults", () => {
    expect(createTaskSchema.parse({ title: "  Add tests  " })).toEqual({
      title: "Add tests",
      description: "",
      status: "TODO",
    });
  });

  it.each(["", "   "])("rejects an empty title: %j", (title) => {
    expect(createTaskSchema.safeParse({ title }).success).toBe(false);
  });

  it.each([1, TASK_TITLE_MAX_LENGTH - 1])(
    "accepts a title at a valid boundary: %i character(s)",
    (length) => {
      expect(createTaskSchema.safeParse({
        title: "a".repeat(length),
      }).success).toBe(true);
    },
  );

  it("accepts a 200-character title", () => {
    const title = "a".repeat(TASK_TITLE_MAX_LENGTH);

    expect(createTaskSchema.parse({ title })).toMatchObject({ title });
  });

  it("trims surrounding spaces before checking the 200-character limit", () => {
    const title = "a".repeat(TASK_TITLE_MAX_LENGTH);

    expect(createTaskSchema.parse({ title: `  ${title}  ` })).toMatchObject({
      title,
    });
  });

  it("rejects a title longer than 200 characters after trimming", () => {
    expect(createTaskSchema.safeParse({
      title: ` ${"a".repeat(TASK_TITLE_MAX_LENGTH + 1)} `,
    }).success).toBe(false);
  });

  it.each([undefined, null, 123])("rejects a non-string title: %j", (title) => {
    expect(createTaskSchema.safeParse({ title }).success).toBe(false);
  });

  it.each(["TODO", "DOING", "DONE"])("accepts status %s", (status) => {
    expect(createTaskSchema.safeParse({ title: "Task", status }).success).toBe(true);
  });

  it("rejects an unsupported status", () => {
    expect(createTaskSchema.safeParse({ title: "Task", status: "ARCHIVED" }).success).toBe(false);
  });

  it.each(["todo", " TODO ", "", null, 1])(
    "rejects an invalid status representation: %j",
    (status) => {
      expect(createTaskSchema.safeParse({ title: "Task", status }).success).toBe(false);
    },
  );

  it("preserves a valid description", () => {
    expect(createTaskSchema.parse({
      title: "Task",
      description: "  Keep surrounding spaces  ",
    }).description).toBe("  Keep surrounding spaces  ");
  });

  it("accepts a description at the defensive limit", () => {
    expect(createTaskSchema.safeParse({
      title: "Task",
      description: "a".repeat(TASK_DESCRIPTION_MAX_LENGTH),
    }).success).toBe(true);
  });

  it("rejects a description over the defensive limit", () => {
    expect(createTaskSchema.safeParse({
      title: "Task",
      description: "a".repeat(TASK_DESCRIPTION_MAX_LENGTH + 1),
    }).success).toBe(false);
  });

  it.each([null, 123])("rejects a non-string description: %j", (description) => {
    expect(createTaskSchema.safeParse({
      title: "Task",
      description,
    }).success).toBe(false);
  });
});

describe("task mutation schemas", () => {
  it.each(["1", 42])("accepts a positive integer task id: %j", (id) => {
    expect(taskIdSchema.parse(id)).toBe(Number(id));
  });

  it.each(["abc", "", 0, -1, 1.5])("rejects an invalid task id: %j", (id) => {
    expect(taskIdSchema.safeParse(id).success).toBe(false);
  });

  it("reuses the task field rules for updates", () => {
    expect(updateTaskSchema.parse({
      id: "3",
      title: "  Updated title  ",
      description: "Updated description",
      status: "DONE",
    })).toEqual({
      id: 3,
      title: "Updated title",
      description: "Updated description",
      status: "DONE",
    });
  });

  it.each([
    { title: "   ", status: "TODO", label: "trimmed empty title" },
    {
      title: "a".repeat(TASK_TITLE_MAX_LENGTH + 1),
      status: "TODO",
      label: "201-character title",
    },
    { title: "Task", status: "ARCHIVED", label: "unsupported status" },
  ])("rejects $label when updating", ({ title, status }) => {
    expect(updateTaskSchema.safeParse({
      id: 1,
      title,
      description: "",
      status,
    }).success).toBe(false);
  });

  it("only accepts a task id and supported status for status updates", () => {
    expect(updateTaskStatusSchema.safeParse({ id: 1, status: "ARCHIVED" }).success).toBe(false);
    expect(updateTaskStatusSchema.parse({ id: 1, status: "DOING" })).toEqual({
      id: 1,
      status: "DOING",
    });
  });

  it("validates delete task ids", () => {
    expect(deleteTaskSchema.safeParse({ id: -1 }).success).toBe(false);
    expect(deleteTaskSchema.parse({ id: "9" })).toEqual({ id: 9 });
  });
});
