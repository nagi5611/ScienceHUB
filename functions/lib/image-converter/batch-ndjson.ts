/**
 * バッチ API 共通（出力形式）
 */

import { parseServerOutputFormat, type ServerOutputFormat } from "./cloudflare-images";

export function parseBatchOutputFormat(value: string): ServerOutputFormat | null {
  return parseServerOutputFormat(value);
}