/**
 * R2 上の動画から range 読み取り + Media Transformations でサムネ JPEG を生成
 * （Stream 一時アップロードは使わない）
 */

import { VIDEO_MEDIA_THUMB_MAX_BYTES } from "./video-media-thumb";

/** faststart 向け先頭読み込み（メタデータ + 先頭フレーム用 mdat） */
export const MEDIA_THUMB_HEAD_BYTES = 8 * 1024 * 1024;
const PROBE_HEAD_BYTES = 512 * 1024;
/** moov 末尾配置の長尺向け（moov 箱が大きくなり得る） */
const MOOV_TAIL_BYTES = 8 * 1024 * 1024;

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

interface BoxRef {
	offset: number;
	size: number;
	type: string;
}

function findTopLevelBox(buffer: Uint8Array, type: string): BoxRef | null {
	let offset = 0;
	while (offset + 8 <= buffer.length) {
		const size = readU32(buffer, offset);
		if (size < 8) break;
		const boxType = boxTypeAt(buffer, offset + 4);
		const end = Math.min(offset + size, buffer.length);
		if (boxType === type) {
			return { offset, size: end - offset, type };
		}
		if (size > 8 && size < 256 * 1024 * 1024) {
			offset += size;
		} else {
			break;
		}
	}
	return null;
}

/** ファイル末尾から完全な moov 箱（ヘッダ含む）を切り出す */
function extractMoovBoxFromTail(
	buffer: Uint8Array,
	fileSize: number
): Uint8Array | null {
	const baseOffset = fileSize - buffer.length;
	for (let i = 0; i + 8 <= buffer.length; i += 1) {
		if (boxTypeAt(buffer, i + 4) !== "moov") continue;
		const size = readU32(buffer, i);
		if (size < 8) continue;
		if (baseOffset + i + size !== fileSize) continue;
		return buffer.subarray(i, i + size);
	}
	return null;
}

/**
 * moov 末尾 MP4 向けに ftyp + moov + 先頭 mdat 断片を並べ替えたミニ MP4 を作る
 * （Media の 100MB 上限内で 0 秒フレーム用）
 */
function buildFaststartSliceFromHeadAndMoov(
	head: Uint8Array,
	moovBox: Uint8Array
): Uint8Array {
	const ftyp = findTopLevelBox(head, "ftyp");
	const mdat = findTopLevelBox(head, "mdat");
	if (!ftyp || !mdat) {
		throw new Error("ftyp または mdat が先頭にありません");
	}
	const ftypBytes = head.subarray(ftyp.offset, ftyp.offset + ftyp.size);
	const mdatBytes = head.subarray(mdat.offset, head.length);
	const total = ftypBytes.length + moovBox.length + mdatBytes.length;
	const out = new Uint8Array(total);
	let write = 0;
	out.set(ftypBytes, write);
	write += ftypBytes.length;
	out.set(moovBox, write);
	write += moovBox.length;
	out.set(mdatBytes, write);
	return out;
}

async function mediaFrameJpeg(
	media: MediaBinding,
	body: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
	maxEdge: number
): Promise<ArrayBuffer> {
	const input =
		body instanceof Uint8Array
			? body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength)
			: body;
	const frame = await media
		.input(input as ReadableStream<Uint8Array>)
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
 * 1) 8MB 未満は全体 2) 先頭 8MB range 3) moov 末尾で ≤100MB は全体
 * 4) moov 末尾で 100MB 超は末尾 range から moov を取り ftyp+moov+先頭 mdat で再試行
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
		const tailLen = Math.min(size, MOOV_TAIL_BYTES);
		const tailObj = await bucket.get(r2Key, {
			range: { offset: size - tailLen, length: tailLen },
		});
		if (!tailObj) {
			throw new Error("末尾 range の読み込みに失敗しました");
		}
		const tailBuf = new Uint8Array(await tailObj.arrayBuffer());
		const moovBox = extractMoovBoxFromTail(tailBuf, size);
		if (!moovBox) {
			throw new Error("末尾から moov を特定できませんでした");
		}
		const headForSlice = headObj
			? new Uint8Array(await (await bucket.get(r2Key, {
					range: { offset: 0, length: headLen },
				}))!.arrayBuffer())
			: new Uint8Array();
		const pseudoFaststart = buildFaststartSliceFromHeadAndMoov(headForSlice, moovBox);
		if (pseudoFaststart.byteLength > VIDEO_MEDIA_THUMB_MAX_BYTES) {
			throw new Error("再構成 MP4 が Media 入力上限を超えています");
		}
		return mediaFrameJpeg(media, pseudoFaststart, maxEdge);
	}

	throw new Error(
		"先頭 range からのサムネ生成に失敗しました（moov 末尾・100MB 超など）"
	);
}