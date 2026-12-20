/**
 * stream-video-thumb Worker — 互換エンドポイント（R2 range + Media、Stream は不使用）
 */

import { extractMediaThumbFromR2 } from "../../../functions/lib/storage/mp4-media-input";

const DEFAULT_MAX_EDGE = 640;

interface WorkerEnv {
	MEDIA: MediaBinding;
	FILES: R2Bucket;
	STREAM_VIDEO_THUMB_WORKER_SECRET?: string;
}

function unauthorized(): Response {
	return Response.json({ error: "unauthorized" }, { status: 401 });
}

function checkSecret(request: Request, env: WorkerEnv): boolean {
	const secret = env.STREAM_VIDEO_THUMB_WORKER_SECRET?.trim();
	if (!secret) return true;
	return request.headers.get("X-Stream-Video-Thumb-Secret") === secret;
}

export default {
	async fetch(request: Request, env: WorkerEnv): Promise<Response> {
		if (!checkSecret(request, env)) return unauthorized();
		const url = new URL(request.url);
		if (request.method !== "POST" || url.pathname !== "/thumb") {
			return new Response("Not Found", { status: 404 });
		}

		let body: { r2Key?: string; label?: string; maxDurationSeconds?: number };
		try {
			body = await request.json();
		} catch {
			return Response.json({ error: "JSON が不正です" }, { status: 400 });
		}

		const r2Key = body.r2Key?.trim();
		if (!r2Key) {
			return Response.json({ error: "r2Key が必要です" }, { status: 400 });
		}

		try {
			const bytes = await extractMediaThumbFromR2(
				env.FILES,
				env.MEDIA,
				r2Key,
				DEFAULT_MAX_EDGE
			);
			return new Response(bytes, {
				headers: { "Content-Type": "image/jpeg" },
			});
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "サムネイルの生成に失敗しました";
			return Response.json({ error: message }, { status: 502 });
		}
	},
};