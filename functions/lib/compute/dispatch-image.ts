/**
 * 画像変換 — R2 staging + compute-gateway 同期 dispatch
 */

import type { Env } from "../types";
import {
  getFileExtension,
  getServerOutputMime,
  type ServerOutputFormat,
} from "../image-converter/cloudflare-images";
import { dispatchImageConvertJob, queryImageConvertCapacity } from "./gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "./constants";
import { batchStagingInputRelayUrl } from "../image-converter/batch-staging";
import {
  createComputeJobId,
  deleteComputeJobObjects,
  resolveComputeJobRelayUrls,
} from "./presign-job";

export interface DispatchServerImageConvertParams {
  file: File;
  format: ServerOutputFormat;
  quality: number;
  maxEdge: number;
  sourceFilename?: string;
  requestedByLabel?: string;
  requestedAt?: string;
}

/** convert-batch ステージング済み（入力の R2 再コピーなし） */
export interface DispatchBatchStagedImageConvertParams {
  batchId: string;
  index: number;
  sourceFilename: string;
  format: ServerOutputFormat;
  quality: number;
  maxEdge: number;
  requestedByLabel?: string;
  requestedAt?: string;
}

export type ServerImageConvertOk = {
  ok: true;
  body: ArrayBuffer;
  mime: string;
};

export type ServerImageConvertFail = {
  ok: false;
  error: string;
  status: number;
};

/** self-hosted Compute Agent で HEIC 等を変換（バイナリ返却） */
export async function convertServerImageViaCompute(
  env: Env,
  params: DispatchServerImageConvertParams,
  hubOrigin: string
): Promise<ServerImageConvertOk | ServerImageConvertFail> {
  const capacity = await queryImageConvertCapacity(env);
  if (!capacity.ok || !capacity.available) {
    return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
  }

  const jobId = createComputeJobId();
  const mime = getServerOutputMime(params.format);
  let inputKey = "";
  let outputKey = "";

  try {
    const relay = resolveComputeJobRelayUrls(jobId, hubOrigin);
    inputKey = relay.inputKey;
    outputKey = relay.outputKey;

    const inputBytes = await params.file.arrayBuffer();
    if (!inputBytes.byteLength) {
      return { ok: false, error: "空のファイルは変換できません", status: 400 };
    }
    if (params.file.size > 0 && inputBytes.byteLength !== params.file.size) {
      return {
        ok: false,
        error: "ファイルの受信サイズが一致しません（アップロードをやり直してください）",
        status: 400,
      };
    }

    await env.FILES.put(inputKey, inputBytes, {
      httpMetadata: { contentType: params.file.type || "application/octet-stream" },
    });

    const dispatched = await dispatchImageConvertJob(env, {
      jobId,
      inputGetUrl: relay.inputGetUrl,
      outputPutUrl: relay.outputPutUrl,
      format: params.format,
      quality: params.quality,
      maxEdge: params.maxEdge,
      inputExt: getFileExtension(params.file.name),
      sourceFilename: params.sourceFilename,
      requestedByLabel: params.requestedByLabel,
      requestedAt: params.requestedAt,
    });

    if (!dispatched.ok) {
      return { ok: false, error: dispatched.error, status: dispatched.status };
    }

    const output = await env.FILES.get(outputKey);
    if (!output) {
      return { ok: false, error: "変換結果が見つかりません", status: 502 };
    }

    const body = await output.arrayBuffer();
    if (!body.byteLength) {
      return { ok: false, error: "変換結果が空です", status: 502 };
    }

    return { ok: true, body, mime };
  } finally {
    if (inputKey || outputKey) {
      await deleteComputeJobObjects(env, inputKey, outputKey);
    }
  }
}

/**
 * バッチステージングから直接 Agent に入力を渡す（1 枚あたり R2 読み書き 2 回削減）
 */
export async function convertBatchStagedImageViaCompute(
  env: Env,
  params: DispatchBatchStagedImageConvertParams,
  hubOrigin: string
): Promise<ServerImageConvertOk | ServerImageConvertFail> {
  const capacity = await queryImageConvertCapacity(env);
  if (!capacity.ok || !capacity.available) {
    return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
  }

  const jobId = createComputeJobId();
  const mime = getServerOutputMime(params.format);
  const outputKey = resolveComputeJobRelayUrls(jobId, hubOrigin).outputKey;
  const inputGetUrl = batchStagingInputRelayUrl(hubOrigin, params.batchId, params.index);
  const outputPutUrl = resolveComputeJobRelayUrls(jobId, hubOrigin).outputPutUrl;

  try {
    const dispatched = await dispatchImageConvertJob(env, {
      jobId,
      inputGetUrl,
      outputPutUrl,
      format: params.format,
      quality: params.quality,
      maxEdge: params.maxEdge,
      inputExt: getFileExtension(params.sourceFilename),
      sourceFilename: params.sourceFilename,
      requestedByLabel: params.requestedByLabel,
      requestedAt: params.requestedAt,
    });

    if (!dispatched.ok) {
      return { ok: false, error: dispatched.error, status: dispatched.status };
    }

    const output = await env.FILES.get(outputKey);
    if (!output) {
      return { ok: false, error: "変換結果が見つかりません", status: 502 };
    }

    const body = await output.arrayBuffer();
    if (!body.byteLength) {
      return { ok: false, error: "変換結果が空です", status: 502 };
    }

    return { ok: true, body, mime };
  } finally {
    await deleteComputeJobObjects(env, "", outputKey);
  }
}

/** self-hosted Compute Agent で HEIC 等を変換 */
export async function dispatchServerImageConvertViaCompute(
  env: Env,
  params: DispatchServerImageConvertParams,
  hubOrigin: string
): Promise<Response> {
  const result = await convertServerImageViaCompute(env, params, hubOrigin);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return new Response(result.body, {
    headers: {
      "Content-Type": result.mime,
      "Cache-Control": "private, no-store",
    },
  });
}