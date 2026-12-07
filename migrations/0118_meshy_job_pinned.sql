-- RUNA-3D 履歴: お気に入り固定（一覧先頭）

ALTER TABLE meshy_jobs ADD COLUMN pinned_at INTEGER;

CREATE INDEX IF NOT EXISTS idx_meshy_jobs_user_pinned
  ON meshy_jobs (user_id, pinned_at DESC, created_at DESC);