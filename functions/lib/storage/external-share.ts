/**
 * クラウドストレージ外部共有フォルダ
 */

import { getSessionUserById } from "../auth";
import type { Env } from "../types";
import type { SessionUser } from "../types";
import { createId, now } from "../types";
import { QUOTA_ADMIN_MAX } from "./constants";
import {
  parseLogicalPath,
  type StorageRootType,
} from "./keys";
import { listDirectory } from "./list";
import { deleteStoragePath, mkdirWithAuth } from "./operations";
import { authorizeStoragePath } from "./permissions";
import { getStorageRootById, type StorageRootRow } from "./quota";
import {
  canExternalShareAcceptUpload,
  isFileInExternalShareFolderRoot,
  sanitizeExternalShareFilename,
  validateExternalShareQuotaAllocation,
} from "./external-share-quota";
import {
  canAllocateStorageBytes,
  getUserCombinedQuota,
  getUserWebSitesUsedBytes,
  getCombinedUserUsedBytes,
} from "./user-combined-quota";
import { streamStorageFile } from "./operations";

export interface ExternalShareFolderRow {
  id: string;
  token: string;
  root_id: string;
  storage_path: string;
  folder_logical_dir: string;
  quota_bytes: number;
  used_bytes: number;
  created_by_user_id: string;
  label: string | null;
  revoked_at: number | null;
  created_at: number;
  updated_at: number;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function generateExternalShareToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return bytesToBase64Url(bytes);
}

export function buildExternalSharePageUrl(request: Request, token: string): string {
  const origin = new URL(request.url).origin;
  return `${origin}/external-share/?t=${encodeURIComponent(token)}`;
}

function normalizeQuotaBytes(value: unknown): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error("割り当て容量が不正です");
  }
  return Math.min(QUOTA_ADMIN_MAX, Math.floor(parsed));
}

async function sumActiveExternalShareQuotas(
  db: D1Database,
  rootId: string,
  excludeShareId?: string | null
): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COALESCE(SUM(quota_bytes), 0) AS total
       FROM storage_external_share_folders
       WHERE root_id = ? AND revoked_at IS NULL
         AND (? IS NULL OR id != ?)`
    )
    .bind(rootId, excludeShareId ?? null, excludeShareId ?? null)
    .first<{ total: number }>();
  return Number(row?.total) || 0;
}

/** フォルダ配下のファイル使用量（file index） */
export async function measureFolderUsedBytes(
  db: D1Database,
  rootId: string,
  folderLogicalDir: string
): Promise<number> {
  const dir = folderLogicalDir.replace(/^\/+|\/+$/g, "");
  const likePrefix = dir ? `${dir}/%` : "%";
  const row = await db
    .prepare(
      `SELECT COALESCE(SUM(size_bytes), 0) AS total
       FROM storage_file_index
       WHERE root_id = ?
         AND (
           (? = '' AND instr(relative_path, '/') = 0)
           OR relative_path LIKE ?
         )`
    )
    .bind(rootId, dir, likePrefix)
    .first<{ total: number }>();
  return Number(row?.total) || 0;
}

async function countFilesUnderFolder(
  db: D1Database,
  rootId: string,
  folderLogicalDir: string
): Promise<number> {
  const dir = folderLogicalDir.replace(/^\/+|\/+$/g, "");
  const likePrefix = dir ? `${dir}/%` : "%";
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS cnt
       FROM storage_file_index
       WHERE root_id = ?
         AND (
           (? = '' AND instr(relative_path, '/') = 0)
           OR relative_path LIKE ?
         )`
    )
    .bind(rootId, dir, likePrefix)
    .first<{ cnt: number }>();
  return Number(row?.cnt) || 0;
}

async function resolveRootCombinedUsed(
  db: D1Database,
  root: StorageRootRow,
  ownerUserId: string
): Promise<number> {
  if (root.root_type !== "user") return root.used_bytes;
  const websiteUsed = await getUserWebSitesUsedBytes(db, ownerUserId);
  return getCombinedUserUsedBytes(root, websiteUsed);
}

async function assertQuotaAllocationForShare(
  db: D1Database,
  root: StorageRootRow,
  ownerUserId: string,
  folderLogicalDir: string,
  quotaBytes: number,
  excludeShareId?: string | null
): Promise<void> {
  const folderUsed = await measureFolderUsedBytes(db, root.id, folderLogicalDir);
  const rootCombinedUsed = await resolveRootCombinedUsed(db, root, ownerUserId);
  const otherSum = await sumActiveExternalShareQuotas(db, root.id, excludeShareId);
  const result = validateExternalShareQuotaAllocation({
    requestedQuotaBytes: quotaBytes,
    folderUsedBytes: folderUsed,
    rootQuotaBytes: root.quota_bytes,
    rootCombinedUsedBytes: rootCombinedUsed,
    otherActiveQuotaSumBytes: otherSum,
    excludeShareId,
  });
  if (!result.ok) {
    throw new Error(result.message);
  }
}

export async function getExternalShareByToken(
  db: D1Database,
  token: string
): Promise<ExternalShareFolderRow | null> {
  if (!token.trim()) return null;
  return db
    .prepare(
      `SELECT * FROM storage_external_share_folders
       WHERE token = ? AND revoked_at IS NULL`
    )
    .bind(token.trim())
    .first<ExternalShareFolderRow>();
}

export async function addExternalShareUsedBytes(
  db: D1Database,
  shareId: string,
  delta: number
): Promise<void> {
  if (delta === 0) return;
  await db
    .prepare(
      `UPDATE storage_external_share_folders
       SET used_bytes = used_bytes + ?, updated_at = ?
       WHERE id = ? AND revoked_at IS NULL`
    )
    .bind(delta, now(), shareId)
    .run();
}

export async function subtractExternalShareUsedBytes(
  db: D1Database,
  shareId: string,
  delta: number
): Promise<void> {
  if (delta <= 0) return;
  await addExternalShareUsedBytes(db, shareId, -delta);
}

/** 論理パス配下の有効な外部共有を検索（ファイル直下のみ） */
export async function findActiveExternalShareForFilePath(
  db: D1Database,
  storagePath: string
): Promise<ExternalShareFolderRow | null> {
  const parsed = parseLogicalPath(storagePath);
  if (!parsed) return null;
  const root = await resolveRootForSharePath(db, parsed);
  if (!root) return null;

  const rows = await db
    .prepare(
      `SELECT * FROM storage_external_share_folders
       WHERE revoked_at IS NULL AND root_id = ?`
    )
    .bind(root.id)
    .all<ExternalShareFolderRow>();

  for (const row of rows.results ?? []) {
    if (
      isFileInExternalShareFolderRoot(
        parsed.relativePath,
        row.folder_logical_dir
      )
    ) {
      return row;
    }
  }
  return null;
}

export async function adjustExternalShareUsedForDeletedFile(
  db: D1Database,
  storagePath: string,
  sizeBytes: number
): Promise<void> {
  if (sizeBytes <= 0) return;
  const share = await findActiveExternalShareForFilePath(db, storagePath);
  if (!share) return;
  await subtractExternalShareUsedBytes(db, share.id, sizeBytes);
}

/** 外部共有フォルダを作成 */
export async function createExternalShareFolder(
  env: Env,
  db: D1Database,
  user: SessionUser,
  input: {
    parentPath: string;
    name?: string;
    quota_bytes: unknown;
    label?: string;
  },
  request: Request
): Promise<{
  id: string;
  token: string;
  url: string;
  storage_path: string;
  quota_bytes: number;
  used_bytes: number;
}> {
  const parentPath = input.parentPath.trim().replace(/\/+$/g, "");
  const parsedParent = parseLogicalPath(parentPath);
  if (!parsedParent) {
    throw new Error("親パスが不正です");
  }

  const quotaBytes = normalizeQuotaBytes(input.quota_bytes);
  const label = input.label?.trim() || null;

  let folderLogicalDir: string;
  let storagePath: string;

  if (input.name?.trim()) {
    const mkdirResult = await mkdirWithAuth(
      env,
      db,
      user,
      parentPath,
      input.name.trim()
    );
    const folderParsed = parseLogicalPath(mkdirResult.path);
    if (!folderParsed) throw new Error("フォルダの作成に失敗しました");
    folderLogicalDir = folderParsed.relativePath;
    storagePath = mkdirResult.path;
  } else {
    if (!parsedParent.relativePath) {
      throw new Error("ルート直下の外部共有はフォルダ名を指定してください");
    }
    folderLogicalDir = parsedParent.relativePath;
    storagePath = parentPath;
    const writeAuth = await authorizeStoragePath(
      env,
      db,
      user,
      storagePath,
      "write",
      true
    );
    if (typeof writeAuth === "string") {
      throw new Error(writeAuth);
    }
    const fileCount = await countFilesUnderFolder(
      db,
      (await resolveRootForSharePath(db, parsedParent))!.id,
      folderLogicalDir
    );
    if (fileCount > 0) {
      throw new Error("空のフォルダのみ外部共有できます");
    }
  }

  const root = await resolveRootForSharePath(db, parseLogicalPath(storagePath)!);
  if (!root) throw new Error("ストレージルートが見つかりません");

  const existing = await db
    .prepare(
      `SELECT id FROM storage_external_share_folders
       WHERE storage_path = ? AND revoked_at IS NULL`
    )
    .bind(storagePath)
    .first();
  if (existing) {
    throw new Error("このフォルダは既に外部共有されています");
  }

  await assertQuotaAllocationForShare(
    db,
    root,
    user.id,
    folderLogicalDir,
    quotaBytes
  );

  const usedBytes = await measureFolderUsedBytes(db, root.id, folderLogicalDir);
  const id = createId("xshr");
  const token = generateExternalShareToken();
  const ts = now();

  await db
    .prepare(
      `INSERT INTO storage_external_share_folders (
        id, token, root_id, storage_path, folder_logical_dir,
        quota_bytes, used_bytes, created_by_user_id, label,
        revoked_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`
    )
    .bind(
      id,
      token,
      root.id,
      storagePath,
      folderLogicalDir,
      quotaBytes,
      usedBytes,
      user.id,
      label,
      ts,
      ts
    )
    .run();

  return {
    id,
    token,
    url: buildExternalSharePageUrl(request, token),
    storage_path: storagePath,
    quota_bytes: quotaBytes,
    used_bytes: usedBytes,
  };
}

async function resolveRootForSharePath(
  db: D1Database,
  parsed: { rootType: StorageRootType; rootKey: string }
): Promise<StorageRootRow | null> {
  if (parsed.rootType === "user") {
    return db
      .prepare(
        `SELECT sr.* FROM storage_roots sr
         JOIN users u ON u.id = sr.user_id
         WHERE sr.root_type = 'user' AND u.username = ?`
      )
      .bind(parsed.rootKey)
      .first<StorageRootRow>();
  }
  return db
    .prepare(
      `SELECT sr.* FROM storage_roots sr
       JOIN hub_groups hg ON hg.id = sr.group_id
       WHERE sr.root_type = 'group' AND hg.slug = ?`
    )
    .bind(parsed.rootKey)
    .first<StorageRootRow>();
}

export async function updateExternalShareQuota(
  env: Env,
  db: D1Database,
  user: SessionUser,
  shareId: string,
  quotaBytesInput: unknown
): Promise<{ quota_bytes: number }> {
  const share = await db
    .prepare(
      `SELECT * FROM storage_external_share_folders
       WHERE id = ? AND revoked_at IS NULL`
    )
    .bind(shareId)
    .first<ExternalShareFolderRow>();
  if (!share) throw new Error("外部共有フォルダが見つかりません");

  const writeAuth = await authorizeStoragePath(
    env,
    db,
    user,
    share.storage_path,
    "write",
    true
  );
  if (typeof writeAuth === "string") {
    throw new Error(writeAuth);
  }

  const root = await getStorageRootById(db, share.root_id);
  if (!root) throw new Error("ストレージルートが見つかりません");

  const quotaBytes = normalizeQuotaBytes(quotaBytesInput);
  await assertQuotaAllocationForShare(
    db,
    root,
    user.id,
    share.folder_logical_dir,
    quotaBytes,
    share.id
  );

  await db
    .prepare(
      `UPDATE storage_external_share_folders
       SET quota_bytes = ?, updated_at = ?
       WHERE id = ?`
    )
    .bind(quotaBytes, now(), share.id)
    .run();

  return { quota_bytes: quotaBytes };
}

export async function revokeExternalShareFolder(
  env: Env,
  db: D1Database,
  user: SessionUser,
  shareId: string
): Promise<void> {
  const share = await db
    .prepare(`SELECT * FROM storage_external_share_folders WHERE id = ?`)
    .bind(shareId)
    .first<ExternalShareFolderRow>();
  if (!share || share.revoked_at != null) {
    throw new Error("外部共有フォルダが見つかりません");
  }

  const writeAuth = await authorizeStoragePath(
    env,
    db,
    user,
    share.storage_path,
    "write",
    true
  );
  if (typeof writeAuth === "string") {
    throw new Error(writeAuth);
  }

  await db
    .prepare(
      `UPDATE storage_external_share_folders
       SET revoked_at = ?, updated_at = ?
       WHERE id = ?`
    )
    .bind(now(), now(), shareId)
    .run();
}

export async function listExternalSharesForUser(
  db: D1Database,
  userId: string,
  storagePathPrefix?: string
): Promise<ExternalShareFolderRow[]> {
  let query = `SELECT * FROM storage_external_share_folders
               WHERE created_by_user_id = ? AND revoked_at IS NULL`;
  const binds: unknown[] = [userId];
  if (storagePathPrefix?.trim()) {
    query += ` AND storage_path LIKE ?`;
    binds.push(`${storagePathPrefix.trim()}%`);
  }
  query += ` ORDER BY created_at DESC`;
  const result = await db
    .prepare(query)
    .bind(...binds)
    .all<ExternalShareFolderRow>();
  return result.results ?? [];
}

export interface ExternalSharePublicInfo {
  label: string | null;
  storage_path: string;
  quota_bytes: number;
  used_bytes: number;
  available_bytes: number;
}

export async function getExternalSharePublicInfo(
  db: D1Database,
  token: string
): Promise<ExternalSharePublicInfo | null> {
  const share = await getExternalShareByToken(db, token);
  if (!share) return null;
  return {
    label: share.label,
    storage_path: share.storage_path,
    quota_bytes: share.quota_bytes,
    used_bytes: share.used_bytes,
    available_bytes: Math.max(0, share.quota_bytes - share.used_bytes),
  };
}

export async function listExternalShareFiles(
  env: Env,
  _db: D1Database,
  share: ExternalShareFolderRow,
  offset = 0,
  limit = 100
) {
  const parsed = parseLogicalPath(share.storage_path);
  if (!parsed) throw new Error("パスが不正です");
  const result = await listDirectory(
    env,
    parsed.rootType,
    parsed.rootKey,
    share.folder_logical_dir,
    { offset, limit, sortField: "name", sortOrder: "asc" }
  );
  const files = result.items.filter((item) => item.type === "file");
  return {
    items: files,
    total: files.length,
    hasMore: result.hasMore,
  };
}

export async function downloadExternalShareFile(
  env: Env,
  db: D1Database,
  token: string,
  filenameInput: string
): Promise<Response> {
  const share = await getExternalShareByToken(db, token);
  if (!share) throw new Error("外部共有フォルダが見つかりません");

  const filename = sanitizeExternalShareFilename(filenameInput);
  if (!filename) throw new Error("ファイル名が不正です");

  const parsed = parseLogicalPath(share.storage_path);
  if (!parsed) throw new Error("パスが不正です");

  const relativeFilePath = share.folder_logical_dir
    ? `${share.folder_logical_dir}/${filename}`
    : filename;

  if (
    !isFileInExternalShareFolderRoot(relativeFilePath, share.folder_logical_dir)
  ) {
    throw new Error("ファイルが見つかりません");
  }

  return streamStorageFile(env, {
    rootType: parsed.rootType,
    rootKey: parsed.rootKey,
    relativePath: relativeFilePath,
  });
}

/** 外部共有フォルダ内のファイルを完全削除（ごみ箱を経由しない） */
export async function deleteExternalShareFile(
  env: Env,
  db: D1Database,
  token: string,
  filenameInput: string
): Promise<{ deleted: true; freed_bytes: number }> {
  const share = await getExternalShareByToken(db, token);
  if (!share) throw new Error("外部共有フォルダが見つかりません");

  const filename = sanitizeExternalShareFilename(filenameInput);
  if (!filename) throw new Error("ファイル名が不正です");

  const parsed = parseLogicalPath(share.storage_path);
  if (!parsed) throw new Error("パスが不正です");

  const relativeFilePath = share.folder_logical_dir
    ? `${share.folder_logical_dir}/${filename}`
    : filename;

  if (
    !isFileInExternalShareFolderRoot(relativeFilePath, share.folder_logical_dir)
  ) {
    throw new Error("ファイルが見つかりません");
  }

  const { freedBytes } = await deleteStoragePath(
    env,
    db,
    {
      rootType: parsed.rootType,
      rootKey: parsed.rootKey,
      relativePath: relativeFilePath,
    },
    false
  );

  if (freedBytes > 0) {
    await subtractExternalShareUsedBytes(db, share.id, freedBytes);
  }

  return { deleted: true, freed_bytes: freedBytes };
}

export async function assertExternalShareUploadAllowed(
  db: D1Database,
  share: ExternalShareFolderRow,
  size: number
): Promise<void> {
  if (size <= 0) throw new Error("ファイルサイズが不正です");

  const root = await getStorageRootById(db, share.root_id);
  if (!root) throw new Error("ストレージルートが見つかりません");

  const rootCombined = await resolveRootCombinedUsed(
    db,
    root,
    share.created_by_user_id
  );

  if (
    !canExternalShareAcceptUpload(
      share.used_bytes,
      share.quota_bytes,
      rootCombined,
      root.quota_bytes,
      size
    )
  ) {
    throw new Error("割り当て領域を超えるためアップロードできません");
  }

  const canRoot = await canAllocateStorageBytes(
    db,
    root,
    share.created_by_user_id,
    size
  );
  if (!canRoot) {
    throw new Error("ストレージ上限を超えるためアップロードできません");
  }
}

export async function loadExternalShareCreatorUser(
  env: Env,
  db: D1Database,
  share: ExternalShareFolderRow
): Promise<SessionUser> {
  const user = await getSessionUserById(env, db, share.created_by_user_id);
  if (!user) throw new Error("作成者が見つかりません");
  return user;
}

/** 作成者の統合クォータ概要（管理 UI 用） */
export async function getExternalShareCreatorQuotaHint(
  db: D1Database,
  userId: string
): Promise<{ quota_bytes: number; combined_used_bytes: number; available_bytes: number } | null> {
  const combined = await getUserCombinedQuota(db, userId);
  if (!combined) return null;
  return {
    quota_bytes: combined.quota_bytes,
    combined_used_bytes: combined.combined_used_bytes,
    available_bytes: combined.available_bytes,
  };
}
