/**
 * Compute ゲートウェイ Worker へのプロキシ（WebSocket + 将来の公開 API）
 * GET /api/compute/gateway/ws
 */

import type { Env } from "../../../lib/types";
import { jsonError } from "../../../lib/types";

/** Worker サービス binding へ転送 */
export const onRequest: PagesFunction<Env> = async (context) => {
  const gateway = context.env.COMPUTE_GATEWAY;
  if (!gateway) {
    return jsonError("Compute ゲートウェイが設定されていません", 503);
  }

  const incoming = new URL(context.request.url);
  const suffix = context.params.path
    ? String(context.params.path)
        .split(",")
        .filter(Boolean)
        .join("/")
    : "";
  const workerPath = suffix ? `/${suffix}` : "/";
  const target = new URL(`https://compute-gateway${workerPath}`);
  target.search = incoming.search;

  const headers = new Headers(context.request.headers);
  return gateway.fetch(
    new Request(target.toString(), {
      method: context.request.method,
      headers,
      body: context.request.body,
      redirect: context.request.redirect,
    })
  );
};