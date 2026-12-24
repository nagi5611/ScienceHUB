/**
 * GET /api/compute/agent/config — 承認済み Agent 向け設定
 */

import type { Env } from "../../../lib/types";
import { jsonError } from "../../../lib/types";
import { getDb } from "../../../lib/db";
import { authenticateComputeNodeToken } from "../../../lib/compute/nodes";
import { readBearerToken } from "../../../lib/compute/tokens";
import { resolveComputeGatewayPublicWsUrl } from "../../../lib/compute/agent-config";

/** Agent 接続設定 */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const token = readBearerToken(context.request);
  if (!token) {
    return jsonError("認証が必要です", 401);
  }

  const db = getDb(context.env);
  const row = await authenticateComputeNodeToken(db, token);
  if (!row) {
    return jsonError("認証に失敗しました", 401);
  }

  return Response.json({
    node_id: row.id,
    display_name: row.display_name,
    ws_url: resolveComputeGatewayPublicWsUrl(context.env, context.request),
    capabilities: JSON.parse(row.capabilities || "[]"),
    cpu_cores: row.cpu_cores,
  });
};