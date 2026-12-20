/**
 * video-thumb-backfill-consumer — 動画サムネをキューから逐次生成して R2 にキャッシュ
 */

import type { Env } from "../../../functions/lib/types";
import {
	enqueueVideoThumbBackfillJobs,
	isVideoThumbBackfillRetryableError,
	processVideoThumbBackfillMessage,
	videoThumbBackfillRetryDelaySeconds,
	type VideoThumbBackfillMessage,
} from "../../../functions/lib/storage/video-thumb-backfill";

interface ConsumerEnv extends Env {
	VIDEO_THUMB_BACKFILL: Queue<VideoThumbBackfillMessage>;
	VIDEO_THUMB_BACKFILL_SECRET?: string;
	DB: D1Database;
	FILES: R2Bucket;
}

function unauthorized(): Response {
	return Response.json({ error: "unauthorized" }, { status: 401 });
}

function checkEnqueueSecret(request: Request, env: ConsumerEnv): boolean {
	const secret = env.VIDEO_THUMB_BACKFILL_SECRET?.trim();
	if (!secret) return true;
	const header = request.headers.get("X-Video-Thumb-Backfill-Secret");
	return header === secret;
}

async function handleEnqueue(request: Request, env: ConsumerEnv): Promise<Response> {
	if (!checkEnqueueSecret(request, env)) return unauthorized();
	if (!env.VIDEO_THUMB_BACKFILL) {
		return Response.json({ error: "queue binding missing" }, { status: 500 });
	}

	const result = await enqueueVideoThumbBackfillJobs(env, env.DB, env.VIDEO_THUMB_BACKFILL);
	console.log(
		`[video-thumb-backfill] enqueue total=${result.totalVideos} cached=${result.alreadyCached} enqueued=${result.enqueued}`
	);
	return Response.json({ ok: true, ...result });
}

export default {
	async fetch(request: Request, env: ConsumerEnv): Promise<Response> {
		const url = new URL(request.url);
		if (request.method === "POST" && url.pathname === "/enqueue") {
			return handleEnqueue(request, env);
		}
		if (request.method === "GET" && url.pathname === "/health") {
			return Response.json({ ok: true, service: "video-thumb-backfill-consumer" });
		}
		return new Response("Not Found", { status: 404 });
	},

	async queue(
		batch: MessageBatch<VideoThumbBackfillMessage>,
		env: ConsumerEnv
	): Promise<void> {
		await Promise.all(
			batch.messages.map(async (message) => {
				const body = message.body;
				const label = `${body.rootType}/${body.rootKey}/${body.relativePath}`;
				try {
					const outcome = await processVideoThumbBackfillMessage(env, body);
					console.log(`[video-thumb-backfill] ok ${label} outcome=${outcome}`);
					message.ack();
				} catch (error) {
					const retryable = isVideoThumbBackfillRetryableError(error);
					const detail = error instanceof Error ? error.message : String(error);
					console.error(
						`[video-thumb-backfill] fail ${label} retryable=${retryable} attempts=${message.attempts} ${detail}`
					);
					if (retryable) {
						const delaySeconds = videoThumbBackfillRetryDelaySeconds(message.attempts);
						message.retry({ delaySeconds });
					} else {
						message.ack();
					}
				}
			})
		);
	},
};