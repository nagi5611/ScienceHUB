/**
 * ストレージ上のファイルサイズ解決
 */

import { getFiles } from "../r2";
import type { Env } from "../types";
import {
  PRESIGN_DOWNLOAD_ASSUMED_BYTES_PER_SEC,
  PRESIGN_DOWNLOAD_MAX_EXPIRES_SEC,
  PRESIGN_EXPIRES_SEC,
} from "./constants";
import { getFileMeta } from "./meta";
import { toR2Key, type ParsedStoragePath } from "./keys";

/** メタと R2 ヘッダからサイズ（バイト）を得る */
export async function resolveStorageFileSizeBytes(
  env: Env,
  parsed: ParsedStoragePath
): Promise<number | null> {
  const meta = await getFileMeta(
    env,
    parsed.rootType,
    parsed.rootKey,
    parsed.relativePath
  );
  if (meta?.sizeBytes != null && meta.sizeBytes >= 0) {
    return meta.sizeBytes;
  }

  const bucket = getFiles(env);
  const r2Key = toR2Key(parsed.rootType, parsed.rootKey, parsed.relativePath);
  const head = await bucket.head(r2Key);
  if (head?.size != null && head.size >= 0) {
    return head.size;
  }
  return null;
}

/** 大容量ダウンロード向け presigned GET の有効期限（秒） */
export function computeDownloadPresignExpiresSec(sizeBytes: number | null): number {
  const base = PRESIGN_EXPIRES_SEC;
  if (sizeBytes == null || sizeBytes <= 0) {
    return base;
  }
  const extra = Math.ceil(sizeBytes / PRESIGN_DOWNLOAD_ASSUMED_BYTES_PER_SEC);
  return Math.min(PRESIGN_DOWNLOAD_MAX_EXPIRES_SEC, base + extra);
}