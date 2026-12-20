/**
 * 本番: 動画サムネバックフィルキューへ全既存動画を投入
 * Usage: npx tsx scripts/start-video-thumb-backfill-remote.ts
 */

import { getPlatformProxy } from "wrangler";
import { enqueueVideoThumbBackfillJobs } from "../functions/lib/storage/video-thumb-backfill";
import type { VideoThumbBackfillMessage } from "../functions/lib/storage/video-thumb-backfill";
import type { Env } from "../functions/lib/types";

interface PagesEnv extends Env {
	sciencehub_db?: D1Database;
	sciencehub_files?: R2Bucket;
	VIDEO_MEDIA_THUMB?: Fetcher;
	STREAM_VIDEO_THUMB?: Fetcher;
}

interface WorkerEnv {
	VIDEO_THUMB_BACKFILL: Queue<VideoThumbBackfillMessage>;
}

async function main(): Promise<void> {
	const pages = await getPlatformProxy<PagesEnv>({
		configPath: "./wrangler.jsonc",
		remoteBindings: true,
	});
	const worker = await getPlatformProxy<WorkerEnv>({
		configPath: "./workers/video-thumb-backfill-consumer/wrangler.jsonc",
		remoteBindings: true,
	});

	try {
		const db = pages.env.sciencehub_db ?? pages.env.DB;
		const files = pages.env.sciencehub_files ?? pages.env.FILES;
		const queue = worker.env.VIDEO_THUMB_BACKFILL;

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

		const result = await enqueueVideoThumbBackfillJobs(remoteEnv, db, queue);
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