/**
 * 外部共有フォルダのクォータ検証（純粋関数・単体テスト用）
 */

export interface ExternalShareQuotaAllocationInput {
  requestedQuotaBytes: number;
  folderUsedBytes: number;
  rootQuotaBytes: number;
  rootCombinedUsedBytes: number;
  otherActiveQuotaSumBytes: number;
  excludeShareId?: string | null;
}

/** フォルダ割当クォータが有効か */
export function validateExternalShareQuotaAllocation(
  input: ExternalShareQuotaAllocationInput
): { ok: true } | { ok: false; message: string } {
  const {
    requestedQuotaBytes,
    folderUsedBytes,
    rootQuotaBytes,
    rootCombinedUsedBytes,
    otherActiveQuotaSumBytes,
  } = input;

  if (!Number.isFinite(requestedQuotaBytes) || requestedQuotaBytes <= 0) {
    return { ok: false, message: "割り当て容量が不正です" };
  }

  if (requestedQuotaBytes < folderUsedBytes) {
    return {
      ok: false,
      message: "割り当て容量はフォルダの使用量以上にしてください",
    };
  }

  const rootAvailable = rootQuotaBytes - rootCombinedUsedBytes;
  if (requestedQuotaBytes > rootAvailable) {
    return {
      ok: false,
      message: "ストレージの残容量を超える割り当てはできません",
    };
  }

  if (otherActiveQuotaSumBytes + requestedQuotaBytes > rootQuotaBytes) {
    return {
      ok: false,
      message: "外部共有フォルダの割り当て合計がストレージ上限を超えます",
    };
  }

  return { ok: true };
}

/** 外部アップロード可否（フォルダ割当 + ルート残） */
export function canExternalShareAcceptUpload(
  folderUsedBytes: number,
  folderQuotaBytes: number,
  rootCombinedUsedBytes: number,
  rootQuotaBytes: number,
  additionalBytes: number
): boolean {
  if (additionalBytes <= 0) return false;
  if (folderUsedBytes + additionalBytes > folderQuotaBytes) return false;
  if (rootCombinedUsedBytes + additionalBytes > rootQuotaBytes) return false;
  return true;
}

/** ファイルが外部共有フォルダ直下か（サブフォルダ不可） */
export function isFileInExternalShareFolderRoot(
  relativeFilePath: string,
  folderLogicalDir: string
): boolean {
  const dir = folderLogicalDir.replace(/^\/+|\/+$/g, "");
  const file = relativeFilePath.replace(/^\/+|\/+$/g, "");
  if (!file) return false;
  if (!dir) {
    return !file.includes("/");
  }
  if (!file.startsWith(`${dir}/`)) return false;
  const rest = file.slice(dir.length + 1);
  return rest.length > 0 && !rest.includes("/");
}

/** 外部共有ダウンロード用ファイル名を検証 */
export function sanitizeExternalShareFilename(filename: string): string | null {
  const trimmed = filename.trim();
  if (!trimmed || trimmed.includes("..") || trimmed.includes("/") || trimmed.includes("\\")) {
    return null;
  }
  const base = trimmed.replace(/^.*\//, "").trim();
  if (!base || base === "." || base === "..") return null;
  if (base.includes("..") || base.includes("/") || base.includes("\\")) return null;
  return base;
}