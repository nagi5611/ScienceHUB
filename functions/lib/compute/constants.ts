/**
 * Compute Agent（self-hosted）共通定数
 */

export const COMPUTE_NODE_TOKEN_PREFIX = "shcn_";
export const COMPUTE_CAPABILITY_IMAGE_CONVERT = "image_convert";
export const COMPUTE_DEFAULT_CAPABILITIES = [COMPUTE_CAPABILITY_IMAGE_CONVERT] as const;

/** ペアリングコード有効期限（30 分） */
export const PAIRING_CODE_TTL_MS = 30 * 60 * 1000;

/** R2 上の一時ジョブプレフィックス */
export const COMPUTE_JOB_R2_PREFIX = "compute-jobs/";

/** 管理画面・ヘルスでオンラインとみなす last_seen 猶予（秒） */
export const COMPUTE_NODE_ONLINE_GRACE_MS = 90_000;

/** 同期画像変換の Hub → Gateway タイムアウト（秒） */
export const COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC = 120;

/** Hub / ゲートウェイで同時に走らせるサーバー変換数（Agent のコア数と揃える） */
export const SERVER_IMAGE_CONVERT_PARALLEL = 16;

export const COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE =
  "画像変換用サーバーがダウン";

export type ComputeNodeStatus = "pending_pairing" | "active" | "revoked";