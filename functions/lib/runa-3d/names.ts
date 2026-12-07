/**
 * RUNA-3D 公開 API・ストレージの命名（クライアントに meshy を露出しない）
 */

export const RUNA_3D_JOBS_TABLE = "runa_3d_jobs";
export const RUNA_3D_JOB_CHAT_LOGS_TABLE = "runa_3d_job_chat_logs";

export const RUNA_3D_API_BASE = "/api/runa-3d";

export function runa3dJobModelUrl(jobId: string): string {
  return `${RUNA_3D_API_BASE}/jobs/${encodeURIComponent(jobId)}/model`;
}

export function runa3dJobThumbnailUrl(jobId: string): string {
  return `${RUNA_3D_API_BASE}/jobs/${encodeURIComponent(jobId)}/thumbnail`;
}

export function runa3dInputPublicUrl(inputId: string): string {
  return `${RUNA_3D_API_BASE}/input/${encodeURIComponent(inputId)}`;
}

export function runa3dOutputR2Key(jobId: string): string {
  return `runa_3d/outputs/${jobId}.glb`;
}

export function runa3dInputR2Key(inputId: string): string {
  return `runa_3d/inputs/${inputId}`;
}

export function runa3dThumbnailR2Key(jobId: string): string {
  return `runa_3d/thumbnails/${jobId}.jpg`;
}

/** 移行前のオブジェクトキー */
export function legacyMeshyOutputR2Key(jobId: string): string {
  return `meshy/outputs/${jobId}.glb`;
}

export function legacyMeshyInputR2Key(inputId: string): string {
  return `meshy/inputs/${inputId}`;
}