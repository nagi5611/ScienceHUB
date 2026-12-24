/**
 * Compute ノード用トークン（agent-tokens と同様の SHA-256 ハッシュ）
 */

import { COMPUTE_NODE_TOKEN_PREFIX } from "./constants";

/** base64url */
export function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

/** 平文トークンを SHA-256 hex に */
export async function hashComputeNodeToken(rawToken: string): Promise<string> {
  const data = new TextEncoder().encode(rawToken);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

/** 新規ノードトークン */
export function generateComputeNodeToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return `${COMPUTE_NODE_TOKEN_PREFIX}${bytesToBase64Url(bytes)}`;
}

/** Authorization ヘッダから Bearer トークンを取得 */
export function readBearerToken(request: Request): string | null {
  const auth = request.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  return token || null;
}

/** Compute ノードトークン形式か */
export function isComputeNodeToken(raw: string): boolean {
  return raw.startsWith(COMPUTE_NODE_TOKEN_PREFIX) && raw.length > COMPUTE_NODE_TOKEN_PREFIX.length + 16;
}

/** ペアリングコードを正規化（XXXX-XXXX → 8 英数字） */
export function normalizePairingCode(input: string): string | null {
  const cleaned = input.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (cleaned.length !== 8) return null;
  return cleaned;
}

/** 表示用ペアリングコード（ABCD-EFGH） */
export function formatPairingCode(code: string): string {
  const c = code.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (c.length !== 8) return code;
  return `${c.slice(0, 4)}-${c.slice(4)}`;
}

/** ペアリングコード用ランダム 8 文字 */
export function generatePairingCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < 8; i++) {
    out += alphabet[bytes[i]! % alphabet.length];
  }
  return out;
}