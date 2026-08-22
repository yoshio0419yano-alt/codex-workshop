-- Chapter 4 starter schema for Neon PostgreSQL.
-- Execute this in the Neon SQL Editor when instructed by the facilitator.

CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'TODO'
    CHECK (status IN ('TODO', 'DOING', 'DONE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

INSERT INTO tasks (title, description, status)
VALUES
  ('Codexでリポジトリを調査する', '既存構成を確認し、変更せずに調査結果をまとめる。', 'DONE'),
  ('AGENTS.mdを設計する', '開発・テスト・セキュリティのルールを定義する。', 'DOING'),
  ('Neonへ接続する', 'DATABASE_URLを設定し、DBからタスクを取得する。', 'TODO');
