/**
 * マニフェスト由来一覧のクライアント側ソート（list.ts の compareStorageItems と同等）
 */

/** @param {Array<{ name: string; type: string; sizeBytes: number | null; updatedAt: number | null; createdAt: number | null; createdBy: string | null; updatedBy: string | null }>} items */
export function sortStorageListItems(items, field, order) {
  return [...items].sort((a, b) => compareStorageItems(a, b, field, order));
}

function compareStorageItems(a, b, field, order) {
  if (field === "name" && a.type !== b.type) {
    return a.type === "folder" ? -1 : 1;
  }

  let result = 0;

  switch (field) {
    case "name":
      result = a.name.localeCompare(b.name, "ja");
      break;
    case "size":
      result = (a.sizeBytes ?? -1) - (b.sizeBytes ?? -1);
      break;
    case "updatedAt":
      result = (a.updatedAt ?? 0) - (b.updatedAt ?? 0);
      break;
    case "createdAt":
      result = (a.createdAt ?? 0) - (b.createdAt ?? 0);
      break;
    case "createdBy":
      result = (a.createdBy ?? "").localeCompare(b.createdBy ?? "", "ja");
      break;
    case "updatedBy":
      result = (a.updatedBy ?? "").localeCompare(b.updatedBy ?? "", "ja");
      break;
    default:
      result = a.name.localeCompare(b.name, "ja");
  }

  if (result === 0) {
    if (a.type !== b.type) {
      return a.type === "folder" ? -1 : 1;
    }
    result = a.name.localeCompare(b.name, "ja");
  }

  return order === "desc" ? -result : result;
}