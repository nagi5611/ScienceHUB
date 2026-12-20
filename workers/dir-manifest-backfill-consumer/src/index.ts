/**
 * dir-manifest-backfill-consumer — ディレクトリ CSV マニフェストをキューから並列生成
 */

import type { Env } from "../../../functions/lib/types";
import {
	enqueueDirManifestBackfillJobs,
	processDirManifestBackfillMessage,
	type DirManifestBackfillMessage,
} from "../../../functions/lib/storage/dir-manifest-backfill";

interface ConsumerEnv extends Env {
	DIR_MANIFEST_BACKFILL: Queue<DirManifestBackfillMessage>;
	DIR_MANIFEST_BACKFILL_SECRET?: string;
	DB: D1Database;
	FILES: R2Bucket;
}

function unauthorized(): Response {
	return Response.json({ error: "unauthorized" }, { status: 401 });
}

function checkSecret(request: Request, env: ConsumerEnv): boolean {
	const secret = env.DIR_MANIFEST_BACKFILL_SECRET?.trim();
	if (!secret) return true;
	return request.headers.get("X-Dir-Manifest-Backfill-Secret") === secret;
}

export default {
	async fetch(request: Request, env: ConsumerEnv): Promise<Response> {
		const url = new URL(request.url);
		if (request.method === "POST" && url.pathname === "/enqueue") {
			if (!checkSecret(request, env)) return unauthorized();
			const result = await enqueueDirManifestBackfillJobs(
				env,
				env.DB,
				env.DIR_MANIFEST_BACKFILL
			);
			console.log(`[dir-manifest-backfill] enqueue ${JSON.stringify(result)}`);
			return Response.json({ ok: true, ...result });
		}
		if (request.method === "GET" && url.pathname === "/health") {
			return Response.json({ ok: true, service: "dir-manifest-backfill-consumer" });
		}
		return new Response("Not Found", { status: 404 });
	},

	async queue(
		batch: MessageBatch<DirManifestBackfillMessage>,
		env: ConsumerEnv
	): Promise<void> {
		await Promise.all(
			batch.messages.map(async (message) => {
				const label = `${message.body.rootType}/${message.body.rootKey}/${message.body.relativeDir || "/"}`;
				try {
					const outcome = await processDirManifestBackfillMessage(env, message.body);
					console.log(`[dir-manifest-backfill] ok ${label} outcome=${outcome}`);
					message.ack();
				} catch (error) {
					const detail = error instanceof Error ? error.message : String(error);
					console.error(`[dir-manifest-backfill] fail ${label} ${detail}`);
					message.retry({ delaySeconds: 30 });
				}
			})
		);
	},
};