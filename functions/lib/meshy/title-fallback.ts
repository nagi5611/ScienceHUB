/** Luna 失敗時に付与するプレースホルダタイトル（再生成の判定用） */
export const MESHY_FALLBACK_TITLE_RE = /^生成モデル \d{1,2}\/\d{1,2}$/;

export function isMeshyFallbackTitle(
  title: string | null | undefined
): boolean {
  const t = title?.trim();
  if (!t) return false;
  return MESHY_FALLBACK_TITLE_RE.test(t);
}