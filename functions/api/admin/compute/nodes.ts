/**
 * GET /api/admin/compute/nodes — 一覧
 * DELETE /api/admin/compute/nodes?id= — 失効
 */

import type { Env } from "../../../lib/types";
import { jsonError } from "../../../lib/types";
import { getDb } from "../../../lib/db";
import { listComputeNodes, revokeComputeNode, rowToPublic } from "../../../lib/compute/nodes";

/** ノード一覧 */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const db = getDb(context.env);
  const rows = await listComputeNodes(db);
  return Response.json({
    nodes: rows.map((row) => rowToPublic(row)),
  });
};

/** ノード失効 */
export const onRequestDelete: PagesFunction<Env> = async (context) => {
  const id = new URL(context.request.url).searchParams.get("id")?.trim();
  if (!id) {
    return jsonError("id を指定してください", 400);
  }
  const db = getDb(context.env);
  const ok = await revokeComputeNode(db, id);
  if (!ok) {
    return jsonError("ノードが見つかりません", 404);
  }
  return Response.json({ ok: true });
};