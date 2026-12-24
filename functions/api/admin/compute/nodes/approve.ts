/**
 * POST /api/admin/compute/nodes/approve
 */

import type { Env } from "../../../../lib/types";
import { jsonError } from "../../../../lib/types";
import { getDb } from "../../../../lib/db";
import { requireAdminSession } from "../../../../lib/admin-session";
import { approveComputePairingByCode } from "../../../../lib/compute/nodes";

interface ApproveBody {
  pairing_code?: string;
  display_name?: string;
}

/** ペアリングコードでノードを承認 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const admin = await requireAdminSession(context.request, context.env);
  if (admin instanceof Response) return admin;

  let body: ApproveBody;
  try {
    body = await context.request.json<ApproveBody>();
  } catch {
    return jsonError("JSON が不正です", 400);
  }

  const code = body.pairing_code?.trim();
  if (!code) {
    return jsonError("pairing_code を指定してください", 400);
  }

  const db = getDb(context.env);
  const adminUser = await db
    .prepare("SELECT id FROM users WHERE username = ?")
    .bind(admin)
    .first<{ id: string }>();

  try {
    const result = await approveComputePairingByCode(
      db,
      code,
      body.display_name?.trim() || "",
      adminUser?.id ?? admin
    );
    return Response.json({
      node: result.node,
      token: result.token,
    });
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "承認に失敗しました",
      400
    );
  }
};