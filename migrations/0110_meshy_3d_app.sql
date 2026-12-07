-- Meshy Image-to-3D アプリ

CREATE TABLE IF NOT EXISTS meshy_jobs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  status TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  message TEXT,
  phase TEXT NOT NULL,
  active_task_id TEXT,
  payload_json TEXT NOT NULL,
  glb_url TEXT,
  thumbnail_url TEXT,
  error TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_meshy_jobs_user ON meshy_jobs (user_id, created_at DESC);

INSERT OR IGNORE INTO hub_apps (
  id, slug, display_name, description, href, icon_emoji, color, position, is_default, created_at, updated_at
) VALUES (
  'app_meshy_3d',
  'meshy-3d',
  'Image to 3D（Meshy）',
  '1枚の画像から 3D モデル（GLB）を生成。印刷・低ポリ・ゲーム小物向けモード',
  '/apps/meshy-3d/',
  '🧊',
  '#8B5CF6',
  22,
  1,
  CAST(strftime('%s', 'now') AS INTEGER),
  CAST(strftime('%s', 'now') AS INTEGER)
);