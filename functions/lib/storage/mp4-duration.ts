/**
 * R2 上の MP4 から再生時間（秒）を moov/mvhd から推定
 */

/** Media Transformations 入力の公式上限（分） */
export const VIDEO_MEDIA_THUMB_MAX_DURATION_SEC = 10 * 60;

const PROBE_HEAD_BYTES = 512 * 1024;
/** faststart でない MP4 は moov がファイル末尾に載る */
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

function readU64(data: Uint8Array, offset: number): bigint {
	let value = 0n;
	for (let i = 0; i < 8; i += 1) {
		value = (value << 8n) | BigInt(data[offset + i]);
	}
	return value;
}

function boxTypeAt(data: Uint8Array, offset: number): string {
	return String.fromCharCode(
		data[offset],
		data[offset + 1],
		data[offset + 2],
		data[offset + 3]
	);
}

/** バッファ先頭から箱を辿り mvhd を探す（faststart 向け） */
function parseMvhdDurationFromBuffer(buffer: Uint8Array): number | null {
	let offset = 0;
	while (offset + 8 <= buffer.length) {
		const size = readU32(buffer, offset);
		if (size < 8) break;
		const type = boxTypeAt(buffer, offset + 4);
		let end = offset + size;
		if (end > buffer.length) {
			if (type !== "moov" && type !== "mvhd") break;
			end = buffer.length;
		}

		if (type === "moov") {
			const inner = parseMvhdDurationFromBuffer(buffer.subarray(offset + 8, end));
			if (inner != null) return inner;
		} else if (type === "mvhd") {
			const version = buffer[offset + 8];
			if (version === 0 && end - offset >= 28) {
				const timescale = readU32(buffer, offset + 20);
				const duration = readU32(buffer, offset + 24);
				if (timescale > 0 && duration > 0) {
					return duration / timescale;
				}
			} else if (version === 1 && end - offset >= 40) {
				const timescale = readU32(buffer, offset + 28);
				const duration = Number(readU64(buffer, offset + 32));
				if (timescale > 0 && duration > 0) {
					return duration / timescale;
				}
			}
		} else if (
			size > 16 &&
			(type === "trak" || type === "mdia" || type === "minf" || type === "stbl")
		) {
			const inner = parseMvhdDurationFromBuffer(buffer.subarray(offset + 8, end));
			if (inner != null) return inner;
		}

		offset = end;
	}
	return null;
}

/** 末尾チャンク内で EOF に一致する moov 箱を探す */
function parseMvhdFromTailChunk(
	buffer: Uint8Array,
	fileSize: number
): number | null {
	const baseOffset = fileSize - buffer.length;
	for (let i = 0; i + 8 <= buffer.length; i += 1) {
		if (boxTypeAt(buffer, i + 4) !== "moov") continue;
		const size = readU32(buffer, i);
		if (size < 8) continue;
		if (baseOffset + i + size !== fileSize) continue;
		const moov = buffer.subarray(i + 8, i + size);
		const duration = parseMvhdDurationFromBuffer(moov);
		if (duration != null) return duration;
	}
	return null;
}

/** R2 オブジェクトの先頭・末尾を読み、動画の長さ（秒）を返す。判定不能は null */
export async function readMp4DurationSeconds(
	bucket: R2Bucket,
	r2Key: string
): Promise<number | null> {
	const head = await bucket.head(r2Key);
	const size = head?.size;
	if (size == null || size < 32) return null;

	if (size <= PROBE_HEAD_BYTES + PROBE_TAIL_BYTES) {
		const full = await bucket.get(r2Key);
		if (!full) return null;
		const buf = new Uint8Array(await full.arrayBuffer());
		const fromHead = parseMvhdDurationFromBuffer(buf);
		if (fromHead != null) return fromHead;
		return parseMvhdFromTailChunk(buf, size);
	}

	const headObj = await bucket.get(r2Key, {
		range: { offset: 0, length: PROBE_HEAD_BYTES },
	});
	if (headObj) {
		const headBuf = new Uint8Array(await headObj.arrayBuffer());
		const fromHead = parseMvhdDurationFromBuffer(headBuf);
		if (fromHead != null) return fromHead;
	}

	const tailLen = Math.min(size, PROBE_TAIL_BYTES);
	const tailObj = await bucket.get(r2Key, {
		range: { offset: size - tailLen, length: tailLen },
	});
	if (!tailObj) return null;
	const tailBuf = new Uint8Array(await tailObj.arrayBuffer());
	return parseMvhdFromTailChunk(tailBuf, size);
}