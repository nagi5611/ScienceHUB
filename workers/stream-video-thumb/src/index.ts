/**
 * stream-video-thumb Worker — 長尺動画を Cloudflare Stream 経由でサムネ JPEG 化
 */

const POLL_INTERVAL_MS = 2500;
const MAX_WAIT_MS = 15 * 60 * 1000;

interface WorkerEnv {
	STREAM: StreamBinding;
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

async function waitReady(stream: StreamBinding, videoId: string): Promise<StreamVideo> {
	const started = Date.now();
	while (Date.now() - started < MAX_WAIT_MS) {
		const info = await stream.video(videoId).details();
		if (info.readyToStream) return info;
		await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
	}
	throw new Error("Stream のエンコードがタイムアウトしました");
}

export default {
	async fetch(request: Request, env: WorkerEnv): Promise<Response> {
		if (!checkSecret(request, env)) return unauthorized();
		const url = new URL(request.url);
		if (request.method !== "POST" || url.pathname !== "/thumb") {
			return new Response("Not Found", { status: 404 });
		}

		let body: { sourceUrl?: string; label?: string };
		try {
			body = await request.json();
		} catch {
			return Response.json({ error: "JSON が不正です" }, { status: 400 });
		}

		const sourceUrl = body.sourceUrl?.trim();
		if (!sourceUrl) {
			return Response.json({ error: "sourceUrl が必要です" }, { status: 400 });
		}
		const label = body.label?.trim() || "video";

		try {
			const uploaded = await env.STREAM.upload(sourceUrl, {
				meta: { name: label.slice(0, 200) },
			});
			const videoId = uploaded.id;
			const ready = await waitReady(env.STREAM, videoId);
			const thumbUrl =
				ready.thumbnail?.trim() ||
				`https://videodelivery.net/${videoId}/thumbnails/thumbnail.jpg?time=1s`;
			const thumbResponse = await fetch(thumbUrl);
			if (!thumbResponse.ok) {
				return Response.json(
					{ error: `Stream サムネイルの取得に失敗しました (${thumbResponse.status})` },
					{ status: 502 }
				);
			}
			const bytes = await thumbResponse.arrayBuffer();
			await env.STREAM.video(videoId).delete().catch(() => {});
			return new Response(bytes, {
				headers: { "Content-Type": "image/jpeg" },
			});
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "Stream サムネイルの生成に失敗しました";
			return Response.json({ error: message }, { status: 502 });
		}
	},
};