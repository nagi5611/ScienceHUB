/**
 * stream-video-thumb Worker — R2 動画を Stream に載せてサムネ JPEG を返す
 */

const POLL_INTERVAL_MS = 2500;
const MAX_WAIT_MS = 15 * 60 * 1000;
const DEFAULT_MAX_DURATION_SEC = 2 * 60 * 60;

interface WorkerEnv {
	STREAM: StreamBinding;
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

async function waitReady(stream: StreamBinding, videoId: string): Promise<StreamVideo> {
	const started = Date.now();
	while (Date.now() - started < MAX_WAIT_MS) {
		const info = await stream.video(videoId).details();
		if (info.readyToStream) return info;
		await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
	}
	throw new Error("Stream のエンコードがタイムアウトしました");
}

async function uploadFromR2(
	stream: StreamBinding,
	bucket: R2Bucket,
	r2Key: string,
	label: string,
	maxDurationSeconds: number
): Promise<string> {
	const obj = await bucket.get(r2Key);
	if (!obj?.body) {
		throw new Error("動画が見つかりません");
	}

	const direct = await stream.createDirectUpload({
		maxDurationSeconds: Math.min(Math.max(maxDurationSeconds, 60), 6 * 60 * 60),
		meta: { name: label.slice(0, 200) },
	});

	const uploadResponse = await fetch(direct.uploadURL, {
		method: "POST",
		body: obj.body,
		headers: {
			"Content-Type": obj.httpMetadata?.contentType ?? "video/mp4",
			"Content-Length": String(obj.size ?? 0),
		},
	});

	if (!uploadResponse.ok) {
		const detail = await uploadResponse.text().catch(() => "");
		throw new Error(
			`Stream へのアップロードに失敗しました (${uploadResponse.status}) ${detail.slice(0, 200)}`
		);
	}

	return direct.id;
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
		const label = body.label?.trim() || "video";
		const maxDurationSeconds =
			typeof body.maxDurationSeconds === "number" && body.maxDurationSeconds > 0
				? Math.round(body.maxDurationSeconds)
				: DEFAULT_MAX_DURATION_SEC;

		try {
			const videoId = await uploadFromR2(
				env.STREAM,
				env.FILES,
				r2Key,
				label,
				maxDurationSeconds
			);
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