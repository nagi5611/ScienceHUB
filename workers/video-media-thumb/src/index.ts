/**
 * video-media-thumb Worker — Media Transformations で R2 動画からフレーム JPEG を抽出
 */

const DEFAULT_MAX_EDGE = 640;

interface WorkerEnv {
	MEDIA: MediaBinding;
	FILES: R2Bucket;
	VIDEO_MEDIA_THUMB_WORKER_SECRET?: string;
}

function unauthorized(): Response {
	return Response.json({ error: "unauthorized" }, { status: 401 });
}

function checkSecret(request: Request, env: WorkerEnv): boolean {
	const secret = env.VIDEO_MEDIA_THUMB_WORKER_SECRET?.trim();
	if (!secret) return true;
	return request.headers.get("X-Video-Media-Thumb-Secret") === secret;
}

export default {
	async fetch(request: Request, env: WorkerEnv): Promise<Response> {
		if (!checkSecret(request, env)) return unauthorized();
		const url = new URL(request.url);
		if (request.method !== "POST" || url.pathname !== "/frame") {
			return new Response("Not Found", { status: 404 });
		}

		let body: { r2Key?: string; maxEdge?: number };
		try {
			body = await request.json();
		} catch {
			return Response.json({ error: "JSON が不正です" }, { status: 400 });
		}

		const r2Key = body.r2Key?.trim();
		if (!r2Key) {
			return Response.json({ error: "r2Key が必要です" }, { status: 400 });
		}

		const maxEdge =
			typeof body.maxEdge === "number" && body.maxEdge >= 10 && body.maxEdge <= 2000
				? Math.round(body.maxEdge)
				: DEFAULT_MAX_EDGE;

		const obj = await env.FILES.get(r2Key);
		if (!obj?.body) {
			return Response.json({ error: "動画が見つかりません" }, { status: 404 });
		}

		try {
			const frame = await env.MEDIA.input(obj.body)
				.transform({ width: maxEdge })
				.output({ mode: "frame", time: "0.5s", format: "jpg" });
			const out = await frame.response();
			if (!out.ok) {
				return Response.json({ error: "フレーム抽出に失敗しました" }, { status: 502 });
			}
			const bytes = await out.arrayBuffer();
			return new Response(bytes, {
				headers: { "Content-Type": "image/jpeg" },
			});
		} catch {
			return Response.json({ error: "フレーム抽出に失敗しました" }, { status: 502 });
		}
	},
};