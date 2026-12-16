/**
 * AI テクスチャ（Meshy v2 /openapi/v2/retexture）
 */

import type { Env } from "../types";
import { createId } from "../types";
import { isR2PresignConfigured, presignGetObject } from "../r2-presign";
import { meshyCreate } from "./client";
import { getMeshyJob, parsePayload, updateMeshyJob, type MeshyJobRow } from "./jobs";
import { assertJobRetextureReady, requireMeshyInputTaskId } from "./job-meshy-input";
import { uploadMeshyInputImage } from "./input-image";

export type RetextureTextureModel = "meshy-7" | "meshy-n1" | "meshy-6-lite";

export interface StartJobRetextureOptions {
  texturePrompt?: string;
  /** アップロード済み参照画像 URL（1枚） */
  textureImageUrl?: string;
  /** 生成ジョブに保存された入力画像を参照 */
  useSourceImage?: boolean;
  uvMode?: "auto" | "preserve" | "regenerate";
}

async function presignInputKey(env: Env, key: string): Promise<string | null> {
  if (!key?.trim() || !isR2PresignConfigured(env)) return null;
  try {
    const url = await presignGetObject(env, key.trim(), { expiresSec: 3600 });
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
  } catch {
    /* ignore */
  }
  return null;
}

/** ジョブに紐づく入力画像の公開 URL（Multi-Image 時は複数） */
export async function sourceImageUrlsForJob(
  env: Env,
  row: MeshyJobRow
): Promise<string[]> {
  let payload;
  try {
    payload = parsePayload(row);
  } catch {
    return [];
  }
  const keys = [
    ...(Array.isArray(payload.inputR2Keys) ? payload.inputR2Keys : []),
    ...(payload.inputR2Key?.trim() ? [payload.inputR2Key.trim()] : []),
  ].filter((k, i, a) => k && a.indexOf(k) === i);

  const urls: string[] = [];
  for (const key of keys.slice(0, 4)) {
    const url = await presignInputKey(env, key);
    if (url) urls.push(url);
  }
  return urls;
}

/** Meshy は texture_prompt / texture_image_url / multiview のいずれか1つのみ */
function buildRetextureMeshyBody(opts: {
  prompt: string;
  imageUrl: string;
  multiview: string[];
  uvMode: "auto" | "preserve" | "regenerate";
}): Record<string, unknown> {
  const { prompt, imageUrl, multiview, uvMode } = opts;
  const hasPrompt = Boolean(prompt);
  const hasImage = Boolean(imageUrl);
  const hasMulti = multiview.length > 0;

  const kinds = [hasPrompt, hasImage, hasMulti].filter(Boolean).length;
  if (kinds === 0) {
    throw new Error("テキスト指示か参照画像のどちらかが必要です");
  }
  if (kinds > 1) {
    throw new Error(
      "テキストと参照画像は同時には指定できません。UI でどちらか一方を選んでください"
    );
  }

  const base: Record<string, unknown> = { uv_mode: uvMode };

  if (hasPrompt) {
    if (prompt.length > 800) {
      throw new Error("テキスト指示は 800 文字以内にしてください");
    }
    return {
      ...base,
      texture_model: "meshy-7",
      texture_prompt: prompt,
    };
  }

  if (hasMulti) {
    if (multiview.length > 4) {
      throw new Error("参照画像は最大 4 枚までです");
    }
    const texture_model = multiview.length > 1 ? "meshy-7" : "meshy-n1";
    if (multiview.length === 1) {
      return {
        ...base,
        texture_model,
        texture_image_url: multiview[0],
      };
    }
    return {
      ...base,
      texture_model,
      multiview_image_urls: multiview,
    };
  }

  return {
    ...base,
    texture_model: "meshy-n1",
    texture_image_url: imageUrl,
  };
}

export async function uploadRetextureReferenceImage(
  env: Env,
  request: Request,
  bytes: Uint8Array,
  mime: string
): Promise<string> {
  const inputId = createId("runa3d_in");
  const stored = await uploadMeshyInputImage(env, request, inputId, bytes, mime);
  if (
    stored.imageUrl.startsWith("data:") ||
    (!stored.imageUrl.startsWith("http://") &&
      !stored.imageUrl.startsWith("https://"))
  ) {
    throw new Error("参照画像の公開 URL を生成できませんでした");
  }
  return stored.imageUrl;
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
  let multiview: string[] = [];

  if (opts.useSourceImage) {
    const fromJob = await sourceImageUrlsForJob(env, row);
    if (fromJob.length > 1) {
      multiview = fromJob;
      imageUrl = "";
    } else if (fromJob.length === 1) {
      imageUrl = fromJob[0]!;
    } else if (!imageUrl && !prompt) {
      throw new Error(
        "このジョブに参照できる入力画像がありません。画像をアップロードするか、テキストで指定してください"
      );
    }
  }

  if (!prompt && !imageUrl && !multiview.length) {
    throw new Error("テキスト指示か参照画像のどちらかが必要です");
  }

  const textureBody = buildRetextureMeshyBody({
    prompt,
    imageUrl,
    multiview,
    uvMode: opts.uvMode ?? "auto",
  });

  const body: Record<string, unknown> = {
    input_task_id: inputTaskId,
    ...textureBody,
  };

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