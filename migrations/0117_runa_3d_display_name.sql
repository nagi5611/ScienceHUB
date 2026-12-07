-- ハブ表示名を 3Dモデル生成(Runa) に更新

UPDATE hub_apps
SET
  display_name = '3Dモデル生成(Runa)',
  updated_at = CAST(strftime('%s', 'now') AS INTEGER)
WHERE slug = 'RUNA-3D';