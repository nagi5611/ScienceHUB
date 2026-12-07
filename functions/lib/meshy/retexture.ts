/**
 * AI テクスチャ（Meshy v2 /openapi/v2/retexture）
 */

import type { Env } from "../types";
import { isR2PresignConfigured, presignGetObject } from "../r2-presign";
import { meshyCreate } from "./client";
import { getMeshyJob, parsePayload, updateMeshyJob, type MeshyJobRow } from "./jobs";
import { assertJobRetextureReady, requireMeshyInputTaskId } from "./job-meshy-input";

export type RetextureTextureModel = "meshy-7" | "meshy-n1" | "meshy-6-lite";

export interface StartJobRetextureOptions {
  texturePrompt?: string;
  textureImageUrl?: string;
  useSourceImage?: boolean;
  textureModel?: RetextureTextureModel;
  uvMode?: "auto" | "preserve" | "regenerate";
}

async function sourceImageUrlForJob(
  env: Env,
  row: MeshyJobRow
): Promise<string | null> {
  let inputKey: string | undefined;
  try {
    inputKey = parsePayload(row).inputR2Key?.trim();
  } catch {
    return null;
  }
  if (!inputKey) return null;
  if (!isR2PresignConfigured(env)) return null;
  try {
    return await presignGetObject(env, inputKey, { expiresSec: 3600 });
  } catch {
    return null;
  }
}

export async function startJobRetexture(
  env: Env,
  db: D1Database,
  apiKey: string,
  row: MeshyJobRow,
  opts: StartJobRetextureOptions
): Promise<MeshyJobRow> {
  assertJobRetextureReady(row);

  const inputTaskId = requireMeshyInputTaskId(row);
  const prompt = opts.texturePrompt?.trim() ?? "";
  let imageUrl = opts.textureImageUrl?.trim() ?? "";

  if (opts.useSourceImage && !imageUrl) {
    const fromJob = await sourceImageUrlForJob(env, row);
    if (fromJob) imageUrl = fromJob;
  }

  if (!prompt && !imageUrl) {
    throw new Error("テクスチャの指示文か参照画像のどちらかが必要です");
  }

  const body: Record<string, unknown> = {
    input_task_id: inputTaskId,
    texture_model: opts.textureModel ?? "meshy-n1",
    uv_mode: opts.uvMode ?? "auto",
  };
  if (prompt) body.texture_prompt = prompt;
  if (imageUrl) body.texture_image_url = imageUrl;

  const { task } = await meshyCreate(apiKey, "/openapi/v2/retexture", body);

  await updateMeshyJob(db, row.id, {
    status: "running",
    phase: "retexture",
    active_task_id: task.id,
    progress: 0,
    message: "AI でテクスチャを生成しています…",
    error: null,
  });

  const updated = await getMeshyJob(db, row.id, row.user_id);
  if (!updated) throw new Error("ジョブの更新に失敗しました");
  return updated;
}