import type { Task } from "../types/task";

export const mockTasks: Task[] = [
  {
    id: 1,
    title: "Codexでリポジトリを調査する",
    description: "既存構成を確認し、変更せずに調査結果をまとめる。",
    status: "DONE",
    createdAt: "2026-08-20",
    updatedAt: "2026-08-20",
  },
  {
    id: 2,
    title: "AGENTS.mdを設計する",
    description: "開発・テスト・セキュリティのルールを定義する。",
    status: "DOING",
    createdAt: "2026-08-21",
    updatedAt: "2026-08-21",
  },
  {
    id: 3,
    title: "Neonへ接続する",
    description: "DATABASE_URLを設定し、DBからタスクを取得する。",
    status: "TODO",
    createdAt: "2026-08-22",
    updatedAt: "2026-08-22",
  },
];
