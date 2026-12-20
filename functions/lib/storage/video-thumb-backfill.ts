/**
 * 既存動画サムネのキューバックフィル（列挙・処理・リトライ判定）
 */

import type { Env } from "../types";
import { classifyStorageMedia } from "./media-kind";
import {
	buildLogicalPath,
	type ParsedStoragePath,
	type StorageRootType,
} from "./keys";
import {
	createVideoMediaThumbnailResponse,
	videoThumbCacheExists,
} from "./video-media-thumb";
import { VideoThumbPendingError } from "./video-stream-thumb";

/** キューメッセージ本文 */
export interface VideoThumbBackfillMessage {
	rootType: StorageRootType;
	rootKey: string;
	relativePath: string;
	/** media-thumb API と同じバージョン（通常は updated_at） */
	versionToken: string;
}

export interface VideoThumbBackfillCandidate {
	rootType: StorageRootType;
	rootKey: string;
	relativePath: string;
	updatedAt: number;
}

const LIST_VIDEOS_SQL = `
SELECT
  fi.relative_path AS relative_path,
  fi.updated_at AS updated_at,
  sr.root_type AS root_type,
  CASE
    WHEN sr.root_type = 'user' THEN u.username
    ELSE hg.slug
  END AS root_key
FROM storage_file_index fi
INNER JOIN storage_roots sr ON sr.id = fi.root_id
LEFT JOIN users u ON sr.root_type = 'user' AND u.id = sr.user_id
LEFT JOIN hub_groups hg ON sr.root_type = 'group' AND hg.id = sr.group_id
WHERE (
  lower(fi.relative_path) LIKE '%.mp4' OR
  lower(fi.relative_path) LIKE '%.webm' OR
  lower(fi.relative_path) LIKE '%.mkv' OR
  lower(fi.relative_path) LIKE '%.avi' OR
  lower(fi.relative_path) LIKE '%.mov' OR
  lower(fi.relative_path) LIKE '%.m4v' OR
  lower(fi.relative_path) LIKE '%.wmv' OR
  lower(fi.relative_path) LIKE '%.flv' OR
  lower(fi.relative_path) LIKE '%.mpeg' OR
  lower(fi.relative_path) LIKE '%.mpg'
)
`;

/** D1 インデックスから本番動画候補を列挙 */
export async function listVideoThumbBackfillCandidates(
	db: D1Database
): Promise<VideoThumbBackfillCandidate[]> {
	const result = await db.prepare(LIST_VIDEOS_SQL).all<{
		relative_path: string;
		updated_at: number;
		root_type: StorageRootType;
		root_key: string | null;
	}>();

	const rows = result.results ?? [];
	const candidates: VideoThumbBackfillCandidate[] = [];
	for (const row of rows) {
		const rootKey = row.root_key?.trim();
		if (!rootKey || !row.relative_path) continue;
		if (classifyStorageMedia(row.relative_path) !== "video") continue;
		candidates.push({
			rootType: row.root_type,
			rootKey,
			relativePath: row.relative_path.replace(/^\/+/, ""),
			updatedAt: row.updated_at ?? 0,
		});
	}
	return candidates;
}

function toParsed(candidate: VideoThumbBackfillCandidate): ParsedStoragePath {
	return {
		rootType: candidate.rootType,
		rootKey: candidate.rootKey,
		relativePath: candidate.relativePath,
	};
}

export interface EnqueueVideoThumbBackfillResult {
	totalVideos: number;
	alreadyCached: number;
	enqueued: number;
}

/** キャッシュ未作成の動画をキューへ 1 件ずつ投入 */
export async function enqueueVideoThumbBackfillJobs(
	env: Env,
	db: D1Database,
	queue: Queue<VideoThumbBackfillMessage>
): Promise<EnqueueVideoThumbBackfillResult> {
	const candidates = await listVideoThumbBackfillCandidates(db);
	let alreadyCached = 0;
	let enqueued = 0;

	for (const candidate of candidates) {
		const parsed = toParsed(candidate);
		const versionToken = String(candidate.updatedAt || 0);
		if (await videoThumbCacheExists(env, parsed, versionToken)) {
			alreadyCached += 1;
			continue;
		}

		const body: VideoThumbBackfillMessage = {
			rootType: candidate.rootType,
			rootKey: candidate.rootKey,
			relativePath: candidate.relativePath,
			versionToken,
		};
		await queue.send(body);
		enqueued += 1;
	}

	return {
		totalVideos: candidates.length,
		alreadyCached,
		enqueued,
	};
}

/** レート制限・Stream クォータ等は遅延リトライ対象 */
export function isVideoThumbBackfillRetryableError(error: unknown): boolean {
	const message =
		error instanceof Error
			? `${error.name}: ${error.message}`
			: String(error);
	const lower = message.toLowerCase();
	if (error instanceof VideoThumbPendingError) return true;
	if (lower.includes("quotareached")) return true;
	if (lower.includes("quota reached")) return true;
	if (lower.includes("rate limit") || lower.includes("rate-limit")) return true;
	if (lower.includes("too many requests")) return true;
	if (lower.includes("429")) return true;
	if (lower.includes("temporarily unavailable")) return true;
	if (lower.includes("timeout") || lower.includes("タイムアウト")) return true;
	return false;
}

/** リトライ遅延秒（試行回数に応じて指数バックオフ、上限 1 時間） */
export function videoThumbBackfillRetryDelaySeconds(attempts: number): number {
	const base = 30;
	const exp = Math.min(attempts, 8);
	const delay = base * 2 ** exp;
	return Math.min(delay, 3600);
}

export type ProcessVideoThumbOutcome = "cached" | "created" | "unsupported";

/** 1 件分: 新規アップロード経路と同じ Worker で R2 キャッシュまで実行 */
export async function processVideoThumbBackfillMessage(
	env: Env,
	message: VideoThumbBackfillMessage
): Promise<ProcessVideoThumbOutcome> {
	const parsed: ParsedStoragePath = {
		rootType: message.rootType,
		rootKey: message.rootKey,
		relativePath: message.relativePath.replace(/^\/+/, ""),
	};

	if (classifyStorageMedia(parsed.relativePath) !== "video") {
		return "unsupported";
	}

	const versionToken = message.versionToken || "0";
	if (await videoThumbCacheExists(env, parsed, versionToken)) {
		return "cached";
	}

	const response = await createVideoMediaThumbnailResponse(env, parsed, versionToken);
	if (!response) {
		return "unsupported";
	}

	if (!response.ok) {
		let detail = `HTTP ${response.status}`;
		try {
			const data = (await response.json()) as { error?: string };
			if (data.error) detail = data.error;
		} catch {
			try {
				detail = (await response.text()).slice(0, 300);
			} catch {
				/* ignore */
			}
		}
		throw new Error(detail);
	}

	await response.arrayBuffer().catch(() => new ArrayBuffer(0));

	const path = buildLogicalPath(parsed.rootType, parsed.rootKey, parsed.relativePath);
	if (!(await videoThumbCacheExists(env, parsed, versionToken))) {
		throw new Error(`サムネキャッシュが作成されませんでした: ${path}`);
	}

	return "created";
}