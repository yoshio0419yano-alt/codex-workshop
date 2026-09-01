import { describe, expect, it } from "vitest";
import { mapTaskRow } from "../lib/tasks";

describe("mapTaskRow", () => {
  it("maps a database row to the Task model", () => {
    expect(mapTaskRow({
      id: 1,
      title: "Neonからタスクを取得する",
      description: "snake_caseをcamelCaseへ変換する。",
      status: "DOING",
      created_at: "2026-08-20T00:00:00.000Z",
      updated_at: new Date("2026-08-21T00:00:00.000Z"),
    })).toEqual({
      id: 1,
      title: "Neonからタスクを取得する",
      description: "snake_caseをcamelCaseへ変換する。",
      status: "DOING",
      createdAt: "2026-08-20T00:00:00.000Z",
      updatedAt: "2026-08-21T00:00:00.000Z",
    });
  });

  it("rejects a status outside the database constraint", () => {
    expect(() => mapTaskRow({
      id: 1,
      title: "Invalid status",
      description: "",
      status: "ARCHIVED",
      created_at: "2026-08-20T00:00:00.000Z",
      updated_at: "2026-08-20T00:00:00.000Z",
    })).toThrow("Invalid task status");
  });

  it("rejects an invalid database timestamp", () => {
    expect(() => mapTaskRow({
      id: 1,
      title: "Invalid timestamp",
      description: "",
      status: "TODO",
      created_at: "invalid",
      updated_at: "2026-08-20T00:00:00.000Z",
    })).toThrow("Invalid created_at");
  });
});
