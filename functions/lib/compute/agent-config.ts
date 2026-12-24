/**
 * Agent 向け接続設定（WS URL 等）
 */

import type { Env } from "../types";

/** Agent が利用する WebSocket ベース URL */
export function resolveComputeGatewayPublicWsUrl(env: Env, request: Request): string {
  const configured = env.COMPUTE_GATEWAY_PUBLIC_WS_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  const publicBase = env.COMPUTE_GATEWAY_PUBLIC_URL?.trim();
  if (publicBase) {
    const wsBase = publicBase
      .replace(/^https:\/\//, "wss://")
      .replace(/^http:\/\//, "ws://")
      .replace(/\/$/, "");
    return `${wsBase}/ws`;
  }
  const base =
    env.OAUTH_REDIRECT_BASE?.trim() ||
    `${new URL(request.url).protocol}//${new URL(request.url).host}`;
  const origin = base.replace(/\/$/, "");
  const wsOrigin = origin.startsWith("https://")
    ? `wss://${origin.slice("https://".length)}`
    : `ws://${origin.slice("http://".length)}`;
  return `${wsOrigin}/api/compute/gateway/ws`;
}