/**
 * 長尺動画: presigned URL 経由で Stream Worker にサムネ生成を委譲
 */

import { getFiles } from "../r2";
import type { Env } from "../types";

export class VideoThumbPendingError extends Error {
	constructor() {
		super("動画サムネイルを準備中です");
		this.name = "VideoThumbPendingError";
	}
}

/** Stream サムネ Worker が利用可能か */
export function isVideoStreamThumbConfigured(env: Env): boolean {
	return Boolean(env.STREAM_VIDEO_THUMB);
}

async function extractViaStreamWorker(
	env: Env,
	r2Key: string,
	label: string,
	maxDurationSeconds: number | null
): Promise<ArrayBuffer> {
	const headers = new Headers({ "Content-Type": "application/json" });
	const secret = env.STREAM_VIDEO_THUMB_WORKER_SECRET?.trim();
	if (secret) {
		headers.set("X-Stream-Video-Thumb-Secret", secret);
	}

	const workerResponse = await env.STREAM_VIDEO_THUMB!.fetch(
		new Request("https://stream-video-thumb/thumb", {
			method: "POST",
			headers,
			body: JSON.stringify({
				r2Key,
				label,
				...(maxDurationSeconds != null
					? { maxDurationSeconds: Math.ceil(maxDurationSeconds) }
					: {}),
			}),
		})
	);

	if (workerResponse.status === 503) {
		throw new VideoThumbPendingError();
	}

	if (!workerResponse.ok) {
		let message = "Stream サムネイルの生成に失敗しました";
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

interface PendingState {
	startedAt: number;
}

async function loadPending(bucket: R2Bucket, key: string): Promise<PendingState | null> {
	const obj = await bucket.get(key);
	if (!obj) return null;
	try {
		return JSON.parse(await obj.text()) as PendingState;
	} catch {
		return null;
	}
}

export interface StreamThumbJob {
	env: Env;
	r2Key: string;
	cacheKey: string;
	pendingR2Key: string;
	label: string;
	sizeBytes: number | null;
	durationSec: number | null;
	waitUntil?: (promise: Promise<unknown>) => void;
}

async function runStreamThumbJob(job: StreamThumbJob): Promise<ArrayBuffer> {
	const { env, r2Key, cacheKey, pendingR2Key, label, durationSec } = job;
	const bucket = getFiles(env);

	let pending = await loadPending(bucket, pendingR2Key);
	if (!pending) {
		pending = { startedAt: Date.now() };
		await bucket.put(pendingR2Key, JSON.stringify(pending), {
			httpMetadata: { contentType: "application/json" },
		});
	}

	try {
		const jpeg = await extractViaStreamWorker(env, r2Key, label, durationSec);
		await bucket.put(cacheKey, jpeg, {
			httpMetadata: { contentType: "image/jpeg" },
		});
		await bucket.delete(pendingR2Key);
		return jpeg;
	} catch (error) {
		if (error instanceof VideoThumbPendingError) {
			throw error;
		}
		await bucket.delete(pendingR2Key).catch(() => {});
		throw error;
	}
}

/** 長尺向け Stream 経由で JPEG を生成 */
export async function extractVideoThumbViaStream(
	job: StreamThumbJob
): Promise<ArrayBuffer> {
	try {
		return await runStreamThumbJob(job);
	} catch (error) {
		if (error instanceof VideoThumbPendingError) {
			job.waitUntil?.(
				runStreamThumbJob(job).catch((bgError) => {
					console.error("Stream thumb background job failed:", bgError);
				})
			);
			throw error;
		}
		throw error;
	}
}