/**
 * R2 上の動画から Media Transformations Worker（R2 range 読み）で静止画サムネイルを生成
 */

import { getFiles } from "../r2";
import type { Env } from "../types";
import { toR2Key, type ParsedStoragePath } from "./keys";
import { isVideoStreamThumbConfigured } from "./video-stream-thumb";

/** Media Transformations の入力上限（公式ドキュメント） */
export const VIDEO_MEDIA_THUMB_MAX_BYTES = 100 * 1024 * 1024;

const VIDEO_THUMB_CACHE_PREFIX = "_sciencehub/video-thumbs/";
const VIDEO_THUMB_MAX_EDGE = 640;

const VIDEO_EXT_RE =
	/\.(mp4|webm|mkv|avi|mov|m4v|wmv|flv|mpeg|mpg)$/i;

function isVideoRelativePath(relativePath: string): boolean {
	return VIDEO_EXT_RE.test(relativePath);
}

async function sha256Hex(input: string): Promise<string> {
	const data = new TextEncoder().encode(input);
	const digest = await crypto.subtle.digest("SHA-256", data);
	return [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");
}

async function buildThumbIdentity(
	parsed: ParsedStoragePath,
	versionToken: string
): Promise<string> {
	return `${parsed.rootType}/${parsed.rootKey}/${parsed.relativePath}:${versionToken}`;
}

export async function buildThumbCacheKey(identity: string): Promise<string> {
	const hash = await sha256Hex(identity);
	return `${VIDEO_THUMB_CACHE_PREFIX}${hash}.jpg`;
}

/** R2 サムネキャッシュの有無（認可済みパス向け） */
export async function videoThumbCacheExists(
	env: Env,
	parsed: ParsedStoragePath,
	versionToken: string
): Promise<boolean> {
	if (!parsed.relativePath || !isVideoRelativePath(parsed.relativePath)) {
		return false;
	}
	const identity = await buildThumbIdentity(parsed, versionToken || "0");
	const cacheKey = await buildThumbCacheKey(identity);
	const bucket = getFiles(env);
	const cached = await bucket.head(cacheKey);
	return cached !== null;
}

/** サーバー側動画サムネイル（Media Worker）が利用可能か */
export function isVideoMediaThumbAvailable(env: Env): boolean {
	return Boolean(env.VIDEO_MEDIA_THUMB) || isVideoStreamThumbConfigured(env);
}

async function extractFrameViaWorker(
	env: Env,
	r2Key: string
): Promise<ArrayBuffer> {
	const headers = new Headers({ "Content-Type": "application/json" });
	const secret = env.VIDEO_MEDIA_THUMB_WORKER_SECRET?.trim();
	if (secret) {
		headers.set("X-Video-Media-Thumb-Secret", secret);
	}

	const workerResponse = await env.VIDEO_MEDIA_THUMB!.fetch(
		new Request("https://video-media-thumb/frame", {
			method: "POST",
			headers,
			body: JSON.stringify({ r2Key, maxEdge: VIDEO_THUMB_MAX_EDGE }),
		})
	);

	if (!workerResponse.ok) {
		let message = "動画サムネイルの生成に失敗しました";
		try {
			const data = (await workerResponse.json()) as { error?: string };
			if (data.error) message = data.error;
		} catch {
			/* ignore */
		}
		throw new Error(message);
	}

	return workerResponse.arrayBuffer();
}

export interface VideoMediaThumbOptions {
	waitUntil?: (promise: Promise<unknown>) => void;
}

/**
 * 認可済みファイル向けに動画サムネイル JPEG を返す。非動画・手段なし時は null。
 */
export async function createVideoMediaThumbnailResponse(
	env: Env,
	parsed: ParsedStoragePath,
	versionToken: string,
	_options: VideoMediaThumbOptions = {}
): Promise<Response | null> {
	if (!parsed.relativePath || !isVideoRelativePath(parsed.relativePath)) {
		return null;
	}

	const bucket = getFiles(env);
	const identity = await buildThumbIdentity(parsed, versionToken || "0");
	const cacheKey = await buildThumbCacheKey(identity);
	const cached = await bucket.get(cacheKey);
	if (cached) {
		return jpegResponse(cached.body);
	}

	const r2Key = toR2Key(parsed.rootType, parsed.rootKey, parsed.relativePath);

	if (!env.VIDEO_MEDIA_THUMB) {
		return null;
	}

	const bytes = await extractFrameViaWorker(env, r2Key);
	await bucket.put(cacheKey, bytes, {
		httpMetadata: { contentType: "image/jpeg" },
	});
	return jpegResponse(bytes);
}

function jpegResponse(body: ReadableStream | ArrayBuffer | ArrayBufferView): Response {
	return new Response(body, {
		headers: {
			"Content-Type": "image/jpeg",
			"Cache-Control": "private, max-age=604800",
		},
	});
}