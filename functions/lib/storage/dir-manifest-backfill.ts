/**
 * ディレクトリ CSV マニフェストのキューバックフィル
 */

import type { Env } from "../types";
import {
	directoryManifestExists,
	listAllDirectoryRelativePaths,
	regenerateDirectoryManifest,
	type DirectoryManifestTarget,
} from "./dir-manifest";

export interface DirManifestBackfillMessage extends DirectoryManifestTarget {}

export interface EnqueueDirManifestBackfillResult {
	rootsScanned: number;
	totalDirectories: number;
	alreadyPresent: number;
	enqueued: number;
}

/** 全ルートを走査し、未作成マニフェストのディレクトリをキューへ投入 */
export async function enqueueDirManifestBackfillJobs(
	env: Env,
	db: D1Database,
	queue: Queue<DirManifestBackfillMessage>
): Promise<EnqueueDirManifestBackfillResult> {
	const roots = await db
		.prepare(
			`SELECT sr.root_type AS root_type,
        CASE WHEN sr.root_type = 'user' THEN u.username ELSE hg.slug END AS root_key
       FROM storage_roots sr
       LEFT JOIN users u ON sr.root_type = 'user' AND u.id = sr.user_id
       LEFT JOIN hub_groups hg ON sr.root_type = 'group' AND hg.id = sr.group_id`
		)
		.all<{ root_type: "user" | "group"; root_key: string | null }>();

	let rootsScanned = 0;
	let totalDirectories = 0;
	let alreadyPresent = 0;
	let enqueued = 0;

	for (const row of roots.results ?? []) {
		const rootKey = row.root_key?.trim();
		if (!rootKey) continue;
		rootsScanned += 1;
		const rootType = row.root_type;
		const dirs = await listAllDirectoryRelativePaths(env, rootType, rootKey);
		totalDirectories += dirs.length;

		for (const relativeDir of dirs) {
			const target: DirectoryManifestTarget = { rootType, rootKey, relativeDir };
			if (await directoryManifestExists(env, target)) {
				alreadyPresent += 1;
				continue;
			}
			await queue.send(target);
			enqueued += 1;
		}
	}

	return { rootsScanned, totalDirectories, alreadyPresent, enqueued };
}

/** キュー 1 件: マニフェスト生成 */
export async function processDirManifestBackfillMessage(
	env: Env,
	message: DirManifestBackfillMessage
): Promise<"created" | "skipped"> {
	const target: DirectoryManifestTarget = {
		rootType: message.rootType,
		rootKey: message.rootKey,
		relativeDir: message.relativeDir.replace(/^\/+|\/+$/g, ""),
	};
	if (await directoryManifestExists(env, target)) {
		return "skipped";
	}
	await regenerateDirectoryManifest(env, target);
	return "created";
}