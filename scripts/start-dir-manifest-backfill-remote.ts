/**
 * 本番: ディレクトリ CSV マニフェストバックフィルをキューへ投入
 * Usage: npx tsx scripts/start-dir-manifest-backfill-remote.ts
 */

import { getPlatformProxy } from "wrangler";
import { enqueueDirManifestBackfillJobs } from "../functions/lib/storage/dir-manifest-backfill";
import type { DirManifestBackfillMessage } from "../functions/lib/storage/dir-manifest-backfill";
import type { Env } from "../functions/lib/types";

interface PagesEnv extends Env {
	sciencehub_db?: D1Database;
	sciencehub_files?: R2Bucket;
}

interface WorkerEnv {
	DIR_MANIFEST_BACKFILL: Queue<DirManifestBackfillMessage>;
}

async function main(): Promise<void> {
	const pages = await getPlatformProxy<PagesEnv>({
		configPath: "./wrangler.jsonc",
		remoteBindings: true,
	});
	const worker = await getPlatformProxy<WorkerEnv>({
		configPath: "./workers/dir-manifest-backfill-consumer/wrangler.jsonc",
		remoteBindings: true,
	});

	try {
		const db = pages.env.sciencehub_db ?? pages.env.DB;
		const files = pages.env.sciencehub_files ?? pages.env.FILES;
		const queue = worker.env.DIR_MANIFEST_BACKFILL;

		if (!db || !files || !queue) {
			throw new Error("D1 / R2 / Queue bindings not available");
		}

		const remoteEnv: PagesEnv = {
			...pages.env,
			DB: db,
			FILES: files,
			sciencehub_db: db,
			sciencehub_files: files,
		};

		const result = await enqueueDirManifestBackfillJobs(remoteEnv, db, queue);
		console.log(JSON.stringify({ ok: true, ...result }, null, 2));
	} finally {
		await pages.dispose();
		await worker.dispose();
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});