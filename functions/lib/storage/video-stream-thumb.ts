/**
 * 長尺動画: R2 を Cloudflare Stream にコピーしサムネ JPEG を取得
 */

import { getFiles } from "../r2";
import { computeDownloadPresignExpiresSec } from "./file-size";
import { isR2PresignConfigured, presignGetObject } from "../r2-presign";
import type { Env } from "../types";

const STREAM_API = "https://api.cloudflare.com/client/v4";
const POLL_INTERVAL_MS = 2500;
const SYNC_POLL_MAX_MS = 55_000;

export class VideoThumbPendingError extends Error {
	constructor() {
		super("動画サムネイルを準備中です");
		this.name = "VideoThumbPendingError";
	}
}

function streamAccountId(env: Env): string | null {
	return env.CLOUDFLARE_ACCOUNT_ID?.trim() || env.R2_ACCOUNT_ID?.trim() || null;
}

function streamApiToken(env: Env): string | null {
	return (
		env.CLOUDFLARE_API_TOKEN?.trim() ||
		env.LUNA_OPENAI_API_KEY?.trim() ||
		env.RUNA_OPENAI_API_KEY?.trim() ||
		null
	);
}

/** Stream コピー + サムネ取得に必要な設定が揃っているか */
export function isVideoStreamThumbConfigured(env: Env): boolean {
	if (!isR2PresignConfigured(env)) return false;
	if (env.CLOUDFLARE_STREAM) return true;
	return Boolean(streamAccountId(env) && streamApiToken(env));
}

function streamBinding(env: Env): StreamBinding | undefined {
	return env.CLOUDFLARE_STREAM;
}

async function streamApi<T>(
	env: Env,
	path: string,
	init: RequestInit = {}
): Promise<T> {
	const accountId = streamAccountId(env);
	const token = streamApiToken(env);
	if (!accountId || !token) {
		throw new Error("Cloudflare Stream API の設定がありません");
	}

	const response = await fetch(`${STREAM_API}/accounts/${accountId}/stream${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${token}`,
			...(init.body ? { "Content-Type": "application/json" } : {}),
			...init.headers,
		},
	});

	const payload = (await response.json()) as {
		success?: boolean;
		errors?: Array<{ message?: string }>;
		result?: T;
	};

	if (!response.ok || payload.success === false) {
		const message =
			payload.errors?.[0]?.message ||
			`Stream API error (${response.status})`;
		throw new Error(message);
	}

	return payload.result as T;
}

interface StreamVideoInfo {
	uid?: string;
	id?: string;
	readyToStream?: boolean;
	status?: { state?: string };
	thumbnail?: string;
	playback?: { hls?: string };
}

function streamVideoId(info: StreamVideoInfo): string {
	const id = info.uid ?? info.id;
	if (!id) throw new Error("Stream 動画 ID が取得できません");
	return id;
}

async function startStreamCopy(env: Env, sourceUrl: string, label: string): Promise<string> {
	const binding = streamBinding(env);
	if (binding) {
		const video = await binding.upload(sourceUrl, {
			meta: { name: label.slice(0, 200) },
		});
		const id = video?.id ?? (video as { uid?: string })?.uid;
		if (!id) {
			throw new Error("Stream へのコピー開始に失敗しました");
		}
		return id;
	}

	const result = await streamApi<{ uid: string }>(env, "/copy", {
		method: "POST",
		body: JSON.stringify({
			url: sourceUrl,
			meta: { name: label.slice(0, 200) },
			requireSignedURLs: false,
			thumbnailTimestampPct: 0.1,
		}),
	});
	if (!result?.uid) {
		throw new Error("Stream へのコピー開始に失敗しました");
	}
	return result.uid;
}

async function getStreamVideo(env: Env, uid: string): Promise<StreamVideoInfo> {
	const binding = streamBinding(env);
	if (binding) {
		const details = await binding.video(uid).details();
		return { ...details, uid: details.id };
	}
	return streamApi<StreamVideoInfo>(env, `/${uid}`, { method: "GET" });
}

function buildThumbnailUrl(info: StreamVideoInfo, videoId: string): string {
	if (info.thumbnail?.trim()) {
		return info.thumbnail.trim();
	}
	return `https://videodelivery.net/${videoId}/thumbnails/thumbnail.jpg?time=1s`;
}

async function fetchStreamThumbnailJpeg(thumbnailUrl: string): Promise<ArrayBuffer> {
	const response = await fetch(thumbnailUrl, { cf: { cacheTtl: 0 } });
	if (!response.ok) {
		throw new Error(`Stream サムネイルの取得に失敗しました (${response.status})`);
	}
	const bytes = await response.arrayBuffer();
	if (bytes.byteLength < 128) {
		throw new Error("Stream サムネイルが空です");
	}
	return bytes;
}

async function deleteStreamVideo(env: Env, uid: string): Promise<void> {
	try {
		const binding = streamBinding(env);
		if (binding) {
			await binding.video(uid).delete();
			return;
		}
		await streamApi(env, `/${uid}`, { method: "DELETE" });
	} catch (error) {
		console.warn("Stream video cleanup failed:", error);
	}
}

async function waitForStreamReady(
	env: Env,
	uid: string,
	deadlineMs: number
): Promise<StreamVideoInfo> {
	const started = Date.now();
	let last: StreamVideoInfo | null = null;
	while (Date.now() - started < deadlineMs) {
		last = await getStreamVideo(env, uid);
		const state = last.status?.state;
		if (last.readyToStream || state === "ready") {
			return last;
		}
		if (state === "error") {
			throw new Error("Stream での動画処理に失敗しました");
		}
		await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
	}
	throw new VideoThumbPendingError();
}

interface PendingState {
	uid: string;
	startedAt: number;
}

async function loadPending(bucket: R2Bucket, key: string): Promise<PendingState | null> {
	const obj = await bucket.get(key);
	if (!obj) return null;
	try {
		const data = JSON.parse(await obj.text()) as PendingState;
		if (data?.uid) return data;
	} catch {
		/* ignore */
	}
	return null;
}

export interface StreamThumbJob {
	env: Env;
	r2Key: string;
	cacheKey: string;
	pendingR2Key: string;
	label: string;
	sizeBytes: number | null;
	waitUntil?: (promise: Promise<unknown>) => void;
}

const BACKGROUND_POLL_MAX_MS = 15 * 60 * 1000;

async function runStreamThumbJob(
	job: StreamThumbJob,
	maxWaitMs = SYNC_POLL_MAX_MS
): Promise<ArrayBuffer> {
	const { env, r2Key, cacheKey, pendingR2Key, label, sizeBytes } = job;
	const bucket = getFiles(env);

	const expiresSec = computeDownloadPresignExpiresSec(sizeBytes);
	const sourceUrl = await presignGetObject(env, r2Key, { expiresSec });

	let pending = await loadPending(bucket, pendingR2Key);
	if (!pending) {
		const uid = await startStreamCopy(env, sourceUrl, label);
		pending = { uid, startedAt: Date.now() };
		await bucket.put(pendingR2Key, JSON.stringify(pending), {
			httpMetadata: { contentType: "application/json" },
		});
	}

	const info = await waitForStreamReady(env, pending.uid, maxWaitMs);
	const thumbUrl = buildThumbnailUrl(info, streamVideoId(info));
	const jpeg = await fetchStreamThumbnailJpeg(thumbUrl);

	await bucket.put(cacheKey, jpeg, {
		httpMetadata: { contentType: "image/jpeg" },
	});
	await bucket.delete(pendingR2Key);

	job.waitUntil?.(deleteStreamVideo(env, pending.uid));

	return jpeg;
}

/** 長尺向け Stream 経由で JPEG を生成（未完了時は VideoThumbPendingError） */
export async function extractVideoThumbViaStream(
	job: StreamThumbJob
): Promise<ArrayBuffer> {
	try {
		return await runStreamThumbJob(job, SYNC_POLL_MAX_MS);
	} catch (error) {
		if (error instanceof VideoThumbPendingError) {
			job.waitUntil?.(
				runStreamThumbJob(job, BACKGROUND_POLL_MAX_MS).catch((bgError) => {
					if (!(bgError instanceof VideoThumbPendingError)) {
						console.error("Stream thumb background job failed:", bgError);
					}
				})
			);
			throw error;
		}
		throw error;
	}
}