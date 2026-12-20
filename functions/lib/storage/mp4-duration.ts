/**
 * R2 上の MP4 から再生時間（秒）を moov/mvhd から推定
 */

/** Media Transformations 入力の公式上限（分） */
export const VIDEO_MEDIA_THUMB_MAX_DURATION_SEC = 10 * 60;

const PROBE_HEAD_BYTES = 512 * 1024;
const PROBE_TAIL_BYTES = 512 * 1024;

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

/** バイト列から mvhd の duration / timescale を探す */
function parseMvhdDurationFromBuffer(buffer: Uint8Array): number | null {
	let offset = 0;
	while (offset + 8 <= buffer.length) {
		const size = readU32(buffer, offset);
		if (size < 8) break;
		const type = String.fromCharCode(
			buffer[offset + 4],
			buffer[offset + 5],
			buffer[offset + 6],
			buffer[offset + 7]
		);
		const end = offset + size;
		if (end > buffer.length) break;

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
		} else if (size > 16 && (type === "trak" || type === "mdia" || type === "minf" || type === "stbl")) {
			const inner = parseMvhdDurationFromBuffer(buffer.subarray(offset + 8, end));
			if (inner != null) return inner;
		}

		offset = end;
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

	const ranges: Array<{ offset: number; length: number }> = [
		{ offset: 0, length: Math.min(size, PROBE_HEAD_BYTES) },
	];
	if (size > PROBE_HEAD_BYTES) {
		const tailLen = Math.min(size, PROBE_TAIL_BYTES);
		ranges.push({ offset: size - tailLen, length: tailLen });
	}

	for (const range of ranges) {
		const obj = await bucket.get(r2Key, { range });
		if (!obj) continue;
		const buf = new Uint8Array(await obj.arrayBuffer());
		const duration = parseMvhdDurationFromBuffer(buf);
		if (duration != null && Number.isFinite(duration) && duration > 0) {
			return duration;
		}
	}
	return null;
}