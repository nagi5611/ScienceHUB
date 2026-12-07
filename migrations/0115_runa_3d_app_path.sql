-- アプリ URL を /apps/meshy-3d から /apps/RUNA-3D へ（slug も RUNA-3D）

UPDATE hub_apps
SET
  slug = 'RUNA-3D',
  href = '/apps/RUNA-3D/',
  updated_at = CAST(strftime('%s', 'now') AS INTEGER)
WHERE slug = 'meshy-3d';