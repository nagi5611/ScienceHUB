/**
 * 本番: ディレクトリ CSV マニフェストバックフィルをキューへ投入
 * Usage: npx tsx scripts/start-dir-manifest-backfill-remote.ts
 */

import { getPlatformProxy } from "wrangler";
import { enqueueDirManifestBackfillJobs } from "../functions/lib/storage/dir-manifest-backfill";
import type { DirManifestBackfillMessage } from "../functions/lib/storage/dir-manifest-backfill";
import type { Env } from "../functions/lib/types";

interface ProxyEnv extends Env {
	DIR_MANIFEST_BACKFILL: Queue<DirManifestBackfillMessage>;
	DB: D1Database;
	FILES: R2Bucket;
}

async function main(): Promise<void> {
	const { env, dispose } = await getPlatformProxy<ProxyEnv>({
		configPath: "./workers/dir-manifest-backfill-consumer/wrangler.jsonc",
		remoteBindings: true,
	});

	const db = env.DB;
	const files = env.FILES;
	const queue = env.DIR_MANIFEST_BACKFILL;

	if (!db || !files || !queue) {
		throw new Error("D1 / R2 / Queue bindings not available");
	}

	const remoteEnv: ProxyEnv = { ...env, DB: db, FILES: files };
	const result = await enqueueDirManifestBackfillJobs(remoteEnv, db, queue);
	console.log(JSON.stringify({ ok: true, ...result }, null, 2));

	await dispose();
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});