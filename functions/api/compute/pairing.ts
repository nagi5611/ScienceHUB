/**
 * POST /api/compute/pairing — Agent ペアリング開始
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import {
  startComputePairing,
  startComputePairingWithGeneratedCode,
} from "../../lib/compute/nodes";
import { formatPairingCode } from "../../lib/compute/tokens";

interface PairingBody {
  pairing_code?: string;
  hostname?: string;
  cpu_cores?: number;
  agent_version?: string;
  capabilities?: string[];
}

/** Agent ペアリングを開始 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  let body: PairingBody;
  try {
    body = await context.request.json<PairingBody>();
  } catch {
    return jsonError("JSON が不正です", 400);
  }

  const db = getDb(context.env);
  try {
    const result = body.pairing_code?.trim()
      ? await startComputePairing(db, {
          pairingCode: body.pairing_code,
          hostname: body.hostname,
          cpuCores: body.cpu_cores,
          agentVersion: body.agent_version,
          capabilities: body.capabilities,
        })
      : await startComputePairingWithGeneratedCode(db, {
          hostname: body.hostname,
          cpuCores: body.cpu_cores,
          agentVersion: body.agent_version,
          capabilities: body.capabilities,
        });

    return Response.json({
      request_id: result.requestId,
      pairing_code: result.pairingCode,
      pairing_code_display: formatPairingCode(result.pairingCode),
      expires_at: result.expiresAt,
    });
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "ペアリングの開始に失敗しました",
      400
    );
  }
};