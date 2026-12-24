/**
 * GET /api/admin/compute/capacity — ゲートウェイの画像変換キャパシティ（管理者）
 */

import type { Env } from "../../../lib/types";
import { jsonError } from "../../../lib/types";
import { queryImageConvertCapacity } from "../../../lib/compute/gateway-client";
import { isComputeImageConvertEnabled } from "../../../lib/compute/gateway-client";
import { listComputeNodes } from "../../../lib/compute/nodes";
import { getDb } from "../../../lib/db";
import { COMPUTE_NODE_ONLINE_GRACE_MS } from "../../../lib/compute/constants";

/** 管理画面用キャパシティ */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const db = getDb(context.env);
  const rows = await listComputeNodes(db);
  const now = Date.now();
  const nodes = rows.map((row) => ({
    id: row.id,
    display_name: row.display_name,
    hostname: row.hostname,
    cpu_cores: row.cpu_cores,
    status: row.status,
    last_seen_at: row.last_seen_at,
    online:
      row.status === "active" &&
      row.last_seen_at != null &&
      now - row.last_seen_at <= COMPUTE_NODE_ONLINE_GRACE_MS,
  }));

  const capacity = await queryImageConvertCapacity(context.env);

  return Response.json({
    compute_image_convert_enabled: isComputeImageConvertEnabled(context.env),
    gateway: capacity,
    nodes,
    now,
  });
};