-- Chapter 4 task manager schema for PostgreSQL / Neon.
-- Application UPDATE statements must set updated_at = CURRENT_TIMESTAMP.

CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER GENERATED ALWAYS AS IDENTITY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'TODO',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT tasks_pkey PRIMARY KEY (id),
  CONSTRAINT tasks_title_valid CHECK (
    title = BTRIM(title)
    AND CHAR_LENGTH(title) BETWEEN 1 AND 200
  ),
  CONSTRAINT tasks_status_valid CHECK (
    status IN ('TODO', 'DOING', 'DONE')
  ),
  CONSTRAINT tasks_timestamps_valid CHECK (
    updated_at >= created_at
  )
);

-- Supports stable task-list ordering:
-- ORDER BY created_at DESC, id DESC
CREATE INDEX IF NOT EXISTS tasks_list_order_idx
  ON tasks (created_at DESC, id DESC);

-- Supports future status filtering while preserving the same stable order:
-- WHERE status = ... ORDER BY created_at DESC, id DESC
CREATE INDEX IF NOT EXISTS tasks_status_order_idx
  ON tasks (status, created_at DESC, id DESC);
