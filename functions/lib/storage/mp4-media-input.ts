/**
 * R2 上の動画から range 読み取り + Media Transformations でサムネ JPEG を生成
 * （Stream 一時アップロードは使わない）
 */

import { VIDEO_MEDIA_THUMB_MAX_BYTES } from "./video-media-thumb";

/** faststart 向け先頭読み込み（メタデータ + 先頭フレーム用 mdat） */
export const MEDIA_THUMB_HEAD_BYTES = 8 * 1024 * 1024;
const PROBE_HEAD_BYTES = 512 * 1024;
const PROBE_TAIL_BYTES = 1024 * 1024;

function readU32(data: Uint8Array, offset: number): number {
	return (
		((data[offset] << 24) |
			(data[offset + 1] << 16) |
			(data[offset + 2] << 8) |
			data[offset + 3]) >>>
		0
	);
}

function boxTypeAt(data: Uint8Array, offset: number): string {
	return String.fromCharCode(
		data[offset],
		data[offset + 1],
		data[offset + 2],
		data[offset + 3]
	);
}

/** 先頭バッファに top-level moov があるか（faststart 目安） */
export function mp4HasMoovInHeadProbe(buffer: Uint8Array): boolean {
	let offset = 0;
	while (offset + 8 <= buffer.length) {
		const size = readU32(buffer, offset);
		if (size < 8) break;
		const type = boxTypeAt(buffer, offset + 4);
		if (type === "moov") return true;
		if (size > 8 && size < 256 * 1024 * 1024) {
			offset += size;
		} else {
			break;
		}
	}
	return false;
}

async function mediaFrameJpeg(
	media: MediaBinding,
	body: ReadableStream<Uint8Array> | ArrayBuffer,
	maxEdge: number
): Promise<ArrayBuffer> {
	const frame = await media
		.input(body as ReadableStream<Uint8Array>)
		.transform({ width: maxEdge })
		.output({ mode: "frame", time: "0s", format: "jpg" });
	const out = await frame.response();
	if (!out.ok) {
		throw new Error("フレーム抽出に失敗しました");
	}
	return out.arrayBuffer();
}

/**
 * R2 オブジェクトを段階的に読み、Media で 0 秒フレーム JPEG を返す。
 * 1) 8MB 未満は全体 2) 先頭 8MB range 3) moov 末尾想定で 100MB 以下は全体 4) 100MB 超は末尾 1MB を追加プローブのみ（再試行は先頭のまま）
 */
export async function extractMediaThumbFromR2(
	bucket: R2Bucket,
	media: MediaBinding,
	r2Key: string,
	maxEdge: number
): Promise<ArrayBuffer> {
	const meta = await bucket.head(r2Key);
	const size = meta?.size;
	if (size == null || size === 0) {
		throw new Error("動画が見つかりません");
	}

	const tryBody = async (
		body: ReadableStream | ArrayBuffer | null | undefined
	): Promise<ArrayBuffer> => {
		if (!body) throw new Error("読み込みに失敗しました");
		return mediaFrameJpeg(media, body, maxEdge);
	};

	if (size <= MEDIA_THUMB_HEAD_BYTES) {
		const obj = await bucket.get(r2Key);
		return tryBody(obj?.body ?? undefined);
	}

	const headLen = MEDIA_THUMB_HEAD_BYTES;
	const headObj = await bucket.get(r2Key, {
		range: { offset: 0, length: headLen },
	});
	if (headObj?.body) {
		try {
			return await tryBody(headObj.body);
		} catch {
			/* 先頭のみでは不足（moov 末尾など）→ フォールバックへ */
		}
	}

	const probeObj = await bucket.get(r2Key, {
		range: { offset: 0, length: Math.min(size, PROBE_HEAD_BYTES) },
	});
	const probeBuf = probeObj
		? new Uint8Array(await probeObj.arrayBuffer())
		: new Uint8Array();
	const faststart = mp4HasMoovInHeadProbe(probeBuf);

	if (!faststart && size <= VIDEO_MEDIA_THUMB_MAX_BYTES) {
		const full = await bucket.get(r2Key);
		return tryBody(full?.body ?? undefined);
	}

	if (!faststart && size > VIDEO_MEDIA_THUMB_MAX_BYTES) {
		const tailLen = Math.min(size, PROBE_TAIL_BYTES);
		await bucket.get(r2Key, {
			range: { offset: size - tailLen, length: tailLen },
		});
		const headRetry = await bucket.get(r2Key, {
			range: { offset: 0, length: headLen },
		});
		return tryBody(headRetry?.body ?? undefined);
	}

	throw new Error(
		"先頭 range からのサムネ生成に失敗しました（moov 末尾・100MB 超など）"
	);
}