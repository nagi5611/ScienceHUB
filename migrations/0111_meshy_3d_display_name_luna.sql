-- 表示名を 3Dモデル生成ルナ に変更（slug は meshy-3d のまま）

UPDATE hub_apps
SET
  display_name = '3Dモデル生成ルナ',
  updated_at = CAST(strftime('%s', 'now') AS INTEGER)
WHERE slug = 'meshy-3d';