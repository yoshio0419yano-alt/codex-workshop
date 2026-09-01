-- Chapter 4 sample data for read verification.
-- The title check makes this script safe to rerun for these workshop records.

INSERT INTO tasks (
  title,
  description,
  status,
  created_at,
  updated_at
)
SELECT
  seed.title,
  seed.description,
  seed.status,
  seed.created_at,
  seed.updated_at
FROM (
  VALUES
    (
      'Codexでリポジトリを調査する',
      '既存構成を確認し、変更せずに調査結果をまとめる。',
      'DONE',
      TIMESTAMPTZ '2026-08-20 00:00:00+09:00',
      TIMESTAMPTZ '2026-08-20 00:00:00+09:00'
    ),
    (
      'AGENTS.mdを設計する',
      '開発・テスト・セキュリティのルールを定義する。',
      'DOING',
      TIMESTAMPTZ '2026-08-21 00:00:00+09:00',
      TIMESTAMPTZ '2026-08-21 00:00:00+09:00'
    ),
    (
      'Neonへ接続する',
      'DATABASE_URLを設定し、DBからタスクを取得する。',
      'TODO',
      TIMESTAMPTZ '2026-08-22 00:00:00+09:00',
      TIMESTAMPTZ '2026-08-22 00:00:00+09:00'
    )
) AS seed(title, description, status, created_at, updated_at)
WHERE NOT EXISTS (
  SELECT 1
  FROM tasks
  WHERE tasks.title = seed.title
);
