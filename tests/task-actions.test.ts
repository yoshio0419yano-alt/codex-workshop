import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  deleteTask: vi.fn(),
  insertTask: vi.fn(),
  updateTask: vi.fn(),
  updateTaskStatus: vi.fn(),
  redirect: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("../lib/tasks", () => ({
  deleteTask: mocks.deleteTask,
  insertTask: mocks.insertTask,
  updateTask: mocks.updateTask,
  updateTaskStatus: mocks.updateTaskStatus,
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));

import {
  changeTaskStatusAction,
  createTaskAction,
  deleteTaskAction,
  updateTaskAction,
} from "../app/tasks/actions";

describe("createTaskAction", () => {
  beforeEach(() => {
    mocks.insertTask.mockReset();
    mocks.updateTask.mockReset();
    mocks.updateTaskStatus.mockReset();
    mocks.deleteTask.mockReset();
    mocks.redirect.mockReset();
    mocks.revalidatePath.mockReset();
  });

  it("returns validation errors without accessing the database", async () => {
    const formData = new FormData();
    formData.set("title", "   ");
    formData.set("status", "TODO");

    const state = await createTaskAction({}, formData);

    expect(state.errors?.title).toContain("タイトルを入力してください。");
    expect(mocks.insertTask).not.toHaveBeenCalled();
  });

  it("inserts validated data, revalidates the list, and redirects", async () => {
    const formData = new FormData();
    formData.set("title", "  Add Server Action tests  ");
    formData.set("description", "Confirm the successful flow.");
    formData.set("status", "DOING");
    mocks.redirect.mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    await expect(createTaskAction({}, formData)).rejects.toThrow("NEXT_REDIRECT");
    expect(mocks.insertTask).toHaveBeenCalledWith({
      title: "Add Server Action tests",
      description: "Confirm the successful flow.",
      status: "DOING",
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/tasks");
    expect(mocks.redirect).toHaveBeenCalledWith("/tasks");
  });

  it("returns a traceable safe code when the database insert fails", async () => {
    const formData = new FormData();
    formData.set("title", "Task");
    mocks.insertTask.mockRejectedValue({ code: "42P01" });
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const state = await createTaskAction({}, formData);

    expect(state.message).toContain("42P01");
    expect(consoleError).toHaveBeenCalledWith(
      "[createTaskAction] Task mutation failed. code=42P01",
    );
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();

    consoleError.mockRestore();
  });
});

describe("task mutation actions", () => {
  beforeEach(() => {
    mocks.updateTask.mockReset();
    mocks.updateTaskStatus.mockReset();
    mocks.deleteTask.mockReset();
    mocks.redirect.mockReset();
    mocks.revalidatePath.mockReset();
  });

  it("updates validated task fields and redirects to the list", async () => {
    const formData = new FormData();
    formData.set("title", "  Updated task  ");
    formData.set("description", "Updated description");
    formData.set("status", "DONE");
    mocks.updateTask.mockResolvedValue(true);
    mocks.redirect.mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    await expect(updateTaskAction(7, {}, formData)).rejects.toThrow("NEXT_REDIRECT");
    expect(mocks.updateTask).toHaveBeenCalledWith({
      id: 7,
      title: "Updated task",
      description: "Updated description",
      status: "DONE",
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/tasks");
    expect(mocks.redirect).toHaveBeenCalledWith("/tasks");
  });

  it("does not update when edit validation fails", async () => {
    const formData = new FormData();
    formData.set("title", "   ");
    formData.set("status", "TODO");

    const state = await updateTaskAction(7, {}, formData);

    expect(state.errors?.title).toBeDefined();
    expect(mocks.updateTask).not.toHaveBeenCalled();
  });

  it("reports an update target that no longer exists", async () => {
    const formData = new FormData();
    formData.set("title", "Task");
    formData.set("status", "TODO");
    mocks.updateTask.mockResolvedValue(false);

    const state = await updateTaskAction(99, {}, formData);

    expect(state.message).toContain("見つかりません");
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("changes only to a supported status", async () => {
    const invalidData = new FormData();
    invalidData.set("status", "ARCHIVED");
    const invalidState = await changeTaskStatusAction(2, {}, invalidData);
    expect(invalidState.errors?.status).toBeDefined();
    expect(mocks.updateTaskStatus).not.toHaveBeenCalled();

    const validData = new FormData();
    validData.set("status", "DOING");
    mocks.updateTaskStatus.mockResolvedValue(true);
    const state = await changeTaskStatusAction(2, {}, validData);

    expect(mocks.updateTaskStatus).toHaveBeenCalledWith(2, "DOING");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/tasks");
    expect(state.message).toBe("ステータスを更新しました。");
  });

  it("deletes an existing task and reports a stale delete", async () => {
    mocks.deleteTask.mockResolvedValueOnce(true).mockResolvedValueOnce(false);

    expect(await deleteTaskAction(3, {}, new FormData())).toEqual({});
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/tasks");

    mocks.revalidatePath.mockClear();
    const state = await deleteTaskAction(3, {}, new FormData());
    expect(state.message).toContain("既に削除");
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("rejects an invalid delete id without accessing the database", async () => {
    const state = await deleteTaskAction(-1, {}, new FormData());

    expect(state.message).toContain("ID");
    expect(mocks.deleteTask).not.toHaveBeenCalled();
  });
});
