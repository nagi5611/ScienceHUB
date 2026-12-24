/**
 * GET /api/compute/pairing/:requestId — 承認待ちポーリング
 */

import type { Env } from "../../../lib/types";
import { jsonError } from "../../../lib/types";
import { getDb } from "../../../lib/db";
import { getPairingStatus } from "../../../lib/compute/nodes";

/** ペアリング状態を返す */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const raw = context.params.requestId;
  const requestId = (Array.isArray(raw) ? raw[0] : raw)?.trim();
  if (!requestId) {
    return jsonError("requestId が不正です", 400);
  }

  const db = getDb(context.env);
  const status = await getPairingStatus(db, requestId);
  return Response.json(status);
};