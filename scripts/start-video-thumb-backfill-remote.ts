/**
 * 本番: 動画サムネバックフィルキューへ全既存動画を投入
 * Usage: npx tsx scripts/start-video-thumb-backfill-remote.ts
 */

import { getPlatformProxy } from "wrangler";
import { enqueueVideoThumbBackfillJobs } from "../functions/lib/storage/video-thumb-backfill";
import type { Env } from "../functions/lib/types";
import type { VideoThumbBackfillMessage } from "../functions/lib/storage/video-thumb-backfill";

interface ProxyEnv extends Env {
	VIDEO_THUMB_BACKFILL: Queue<VideoThumbBackfillMessage>;
	DB: D1Database;
	FILES: R2Bucket;
}

async function main(): Promise<void> {
	const { env, dispose } = await getPlatformProxy<ProxyEnv>({
		configPath: "./workers/video-thumb-backfill-consumer/wrangler.jsonc",
		remoteBindings: true,
	});

	const db = env.DB;
	const files = env.FILES;
	const queue = env.VIDEO_THUMB_BACKFILL;

	if (!db || !files || !queue) {
		throw new Error("D1 / R2 / Queue bindings not available");
	}

	const remoteEnv: ProxyEnv = { ...env, DB: db, FILES: files };

	const result = await enqueueVideoThumbBackfillJobs(remoteEnv, db, queue);
	console.log(JSON.stringify({ ok: true, ...result }, null, 2));

	await dispose();
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});