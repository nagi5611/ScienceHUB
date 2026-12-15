-- クラウドストレージ: 外部共有フォルダ（匿名一覧・DL・アップロード）

CREATE TABLE IF NOT EXISTS storage_external_share_folders (
  id TEXT PRIMARY KEY NOT NULL,
  token TEXT NOT NULL UNIQUE,
  root_id TEXT NOT NULL REFERENCES storage_roots (id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  folder_logical_dir TEXT NOT NULL,
  quota_bytes INTEGER NOT NULL CHECK (quota_bytes > 0),
  used_bytes INTEGER NOT NULL DEFAULT 0 CHECK (used_bytes >= 0),
  created_by_user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  label TEXT,
  revoked_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  CHECK (used_bytes <= quota_bytes)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_storage_external_share_active_path
  ON storage_external_share_folders (storage_path)
  WHERE revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_storage_external_share_root
  ON storage_external_share_folders (root_id, revoked_at);

ALTER TABLE storage_upload_sessions ADD COLUMN external_share_id TEXT REFERENCES storage_external_share_folders (id);

CREATE INDEX IF NOT EXISTS idx_storage_upload_sessions_external_share
  ON storage_upload_sessions (external_share_id, status)
  WHERE external_share_id IS NOT NULL;