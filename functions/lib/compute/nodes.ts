/**
 * compute_nodes D1 CRUD
 */

import type { D1Database } from "@cloudflare/workers-types";
import { createId, now } from "../types";
import {
  COMPUTE_DEFAULT_CAPABILITIES,
  COMPUTE_NODE_ONLINE_GRACE_MS,
  type ComputeNodeStatus,
} from "./constants";
import {
  generateComputeNodeToken,
  generatePairingCode,
  hashComputeNodeToken,
  normalizePairingCode,
} from "./tokens";

export interface ComputeNodeRow {
  id: string;
  display_name: string;
  status: string;
  pairing_code_hash: string | null;
  pairing_expires_at: number | null;
  token_hash: string | null;
  token_prefix: string | null;
  capabilities: string;
  cpu_cores: number;
  agent_version: string | null;
  hostname: string | null;
  last_seen_at: number | null;
  approved_at: number | null;
  approved_by_user_id: string | null;
  created_at: number;
  revoked_at: number | null;
}

export interface ComputeNodePublic {
  id: string;
  display_name: string;
  status: ComputeNodeStatus;
  capabilities: string[];
  cpu_cores: number;
  agent_version: string | null;
  hostname: string | null;
  last_seen_at: number | null;
  approved_at: number | null;
  token_prefix: string | null;
  online: boolean;
  created_at: number;
}

function parseCapabilities(json: string): string[] {
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed)) return [...COMPUTE_DEFAULT_CAPABILITIES];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [...COMPUTE_DEFAULT_CAPABILITIES];
  }
}

export function rowToPublic(row: ComputeNodeRow, onlineOverride?: boolean): ComputeNodePublic {
  const ts = now();
  const online =
    onlineOverride ??
    (row.status === "active" &&
      row.last_seen_at != null &&
      ts - row.last_seen_at <= COMPUTE_NODE_ONLINE_GRACE_MS);
  return {
    id: row.id,
    display_name: row.display_name,
    status: row.status as ComputeNodeStatus,
    capabilities: parseCapabilities(row.capabilities),
    cpu_cores: row.cpu_cores,
    agent_version: row.agent_version,
    hostname: row.hostname,
    last_seen_at: row.last_seen_at,
    approved_at: row.approved_at,
    token_prefix: row.token_prefix,
    online,
    created_at: row.created_at,
  };
}

export async function listComputeNodes(db: D1Database): Promise<ComputeNodeRow[]> {
  const result = await db
    .prepare(
      `SELECT id, display_name, status, pairing_code_hash, pairing_expires_at,
              token_hash, token_prefix, capabilities, cpu_cores, agent_version, hostname,
              last_seen_at, approved_at, approved_by_user_id, created_at, revoked_at
       FROM compute_nodes
       WHERE revoked_at IS NULL
       ORDER BY created_at DESC`
    )
    .all<ComputeNodeRow>();
  return result.results ?? [];
}

export async function getComputeNodeById(
  db: D1Database,
  id: string
): Promise<ComputeNodeRow | null> {
  return await db
    .prepare(
      `SELECT id, display_name, status, pairing_code_hash, pairing_expires_at,
              token_hash, token_prefix, capabilities, cpu_cores, agent_version, hostname,
              last_seen_at, approved_at, approved_by_user_id, created_at, revoked_at
       FROM compute_nodes
       WHERE id = ?`
    )
    .bind(id)
    .first<ComputeNodeRow>();
}

export async function getActiveComputeNodeByTokenHash(
  db: D1Database,
  tokenHash: string
): Promise<ComputeNodeRow | null> {
  return await db
    .prepare(
      `SELECT id, display_name, status, pairing_code_hash, pairing_expires_at,
              token_hash, token_prefix, capabilities, cpu_cores, agent_version, hostname,
              last_seen_at, approved_at, approved_by_user_id, created_at, revoked_at
       FROM compute_nodes
       WHERE token_hash = ? AND status = 'active' AND revoked_at IS NULL`
    )
    .bind(tokenHash)
    .first<ComputeNodeRow>();
}

export async function authenticateComputeNodeToken(
  db: D1Database,
  rawToken: string
): Promise<ComputeNodeRow | null> {
  const hash = await hashComputeNodeToken(rawToken);
  return await getActiveComputeNodeByTokenHash(db, hash);
}

export async function touchComputeNodeLastSeen(
  db: D1Database,
  nodeId: string
): Promise<void> {
  await db
    .prepare("UPDATE compute_nodes SET last_seen_at = ? WHERE id = ?")
    .bind(now(), nodeId)
    .run();
}

export async function revokeComputeNode(db: D1Database, nodeId: string): Promise<boolean> {
  const result = await db
    .prepare(
      `UPDATE compute_nodes
       SET status = 'revoked', revoked_at = ?
       WHERE id = ? AND revoked_at IS NULL`
    )
    .bind(now(), nodeId)
    .run();
  return (result.meta.changes ?? 0) > 0;
}

export interface StartPairingParams {
  pairingCode: string;
  hostname?: string;
  cpuCores?: number;
  agentVersion?: string;
  capabilities?: string[];
}

export interface StartPairingResult {
  requestId: string;
  pairingCode: string;
  expiresAt: number;
}

/** Agent からのペアリング開始 */
export async function startComputePairing(
  db: D1Database,
  params: StartPairingParams
): Promise<StartPairingResult> {
  const normalized = normalizePairingCode(params.pairingCode);
  if (!normalized) {
    throw new Error("ペアリングコードが不正です");
  }
  const id = createId("cn");
  const created = now();
  const expiresAt = created + 30 * 60 * 1000;
  const codeHash = await hashComputeNodeToken(`pair:${normalized}`);
  const caps = params.capabilities?.length
    ? JSON.stringify(params.capabilities)
    : JSON.stringify([...COMPUTE_DEFAULT_CAPABILITIES]);

  await db
    .prepare(
      `INSERT INTO compute_nodes (
        id, display_name, status, pairing_code_hash, pairing_expires_at,
        capabilities, cpu_cores, agent_version, hostname, created_at
      ) VALUES (?, ?, 'pending_pairing', ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      id,
      params.hostname?.trim() || "未設定",
      codeHash,
      expiresAt,
      caps,
      Math.max(1, Math.min(256, params.cpuCores ?? 1)),
      params.agentVersion?.trim() || null,
      params.hostname?.trim() || null,
      created
    )
    .run();

  return { requestId: id, pairingCode: normalized, expiresAt };
}

/** Agent 用: コードをサーバー生成で開始 */
export async function startComputePairingWithGeneratedCode(
  db: D1Database,
  params: Omit<StartPairingParams, "pairingCode">
): Promise<StartPairingResult> {
  const code = generatePairingCode();
  return await startComputePairing(db, { ...params, pairingCode: code });
}

export async function getPairingStatus(
  db: D1Database,
  requestId: string
): Promise<{
  status: "pending" | "approved" | "expired" | "revoked" | "unknown";
}> {
  const row = await getComputeNodeById(db, requestId);
  if (!row) return { status: "unknown" };
  if (row.revoked_at) return { status: "revoked" };
  if (row.status === "active") return { status: "approved" };
  if (row.status !== "pending_pairing") return { status: "unknown" };
  const ts = now();
  if (row.pairing_expires_at != null && ts > row.pairing_expires_at) {
    return { status: "expired" };
  }
  return { status: "pending" };
}

export interface ApprovePairingResult {
  node: ComputeNodePublic;
  token: string;
}

/** 管理者がペアリングコードで承認 */
export async function approveComputePairingByCode(
  db: D1Database,
  pairingCode: string,
  displayName: string,
  approvedByUserId: string
): Promise<ApprovePairingResult> {
  const normalized = normalizePairingCode(pairingCode);
  if (!normalized) {
    throw new Error("ペアリングコードが不正です");
  }
  const codeHash = await hashComputeNodeToken(`pair:${normalized}`);
  const row = await db
    .prepare(
      `SELECT id, display_name, status, pairing_code_hash, pairing_expires_at,
              token_hash, token_prefix, capabilities, cpu_cores, agent_version, hostname,
              last_seen_at, approved_at, approved_by_user_id, created_at, revoked_at
       FROM compute_nodes
       WHERE pairing_code_hash = ? AND status = 'pending_pairing' AND revoked_at IS NULL`
    )
    .bind(codeHash)
    .first<ComputeNodeRow>();

  if (!row) {
    throw new Error("該当するペアリングリクエストが見つかりません");
  }
  const ts = now();
  if (row.pairing_expires_at != null && ts > row.pairing_expires_at) {
    throw new Error("ペアリングコードの有効期限が切れています");
  }

  const rawToken = generateComputeNodeToken();
  const tokenHash = await hashComputeNodeToken(rawToken);
  const tokenPrefix = rawToken.slice(0, 12);

  await db
    .prepare(
      `UPDATE compute_nodes
       SET status = 'active', display_name = ?, token_hash = ?, token_prefix = ?,
           pairing_code_hash = NULL, pairing_expires_at = NULL,
           approved_at = ?, approved_by_user_id = ?
       WHERE id = ?`
    )
    .bind(
      displayName.trim() || row.hostname || "Compute Node",
      tokenHash,
      tokenPrefix,
      ts,
      approvedByUserId,
      row.id
    )
    .run();

  const updated = await getComputeNodeById(db, row.id);
  if (!updated) throw new Error("ノードの更新に失敗しました");

  return {
    node: rowToPublic(updated, false),
    token: rawToken,
  };
}

/** 直近に last_seen のある active ノードが image_convert を持つか */
export async function hasRecentlySeenImageConvertNode(db: D1Database): Promise<boolean> {
  const ts = now();
  const cutoff = ts - COMPUTE_NODE_ONLINE_GRACE_MS;
  const result = await db
    .prepare(
      `SELECT id FROM compute_nodes
       WHERE status = 'active' AND revoked_at IS NULL
         AND last_seen_at IS NOT NULL AND last_seen_at >= ?
         AND capabilities LIKE '%image_convert%'
       LIMIT 1`
    )
    .bind(cutoff)
    .first<{ id: string }>();
  return Boolean(result?.id);
}