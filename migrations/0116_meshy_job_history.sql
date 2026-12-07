-- RUNA-3D 生成履歴: ジョブ・タイトル・チャットログ・R2 出力の紐付け

ALTER TABLE meshy_jobs ADD COLUMN title TEXT;
ALTER TABLE meshy_jobs ADD COLUMN chat_log_id TEXT;
ALTER TABLE meshy_jobs ADD COLUMN output_r2_key TEXT;
ALTER TABLE meshy_jobs ADD COLUMN title_generated_at INTEGER;

CREATE TABLE IF NOT EXISTS meshy_job_chat_logs (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  job_id TEXT NOT NULL UNIQUE,
  messages_json TEXT NOT NULL DEFAULT '[]',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (job_id) REFERENCES meshy_jobs (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_meshy_job_chat_logs_user
  ON meshy_job_chat_logs (user_id, updated_at DESC);