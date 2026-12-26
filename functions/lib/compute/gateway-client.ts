/**
 * compute-gateway Worker 呼び出し
 */

import type { Env } from "../types";
import type { ServerOutputFormat } from "../image-converter/cloudflare-images";
import {
  COMPUTE_CAPABILITY_IMAGE_CONVERT,
  COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE,
  COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC,
} from "./constants";

export function isComputeGatewayConfigured(env: Env): boolean {
  return Boolean(env.COMPUTE_GATEWAY || env.COMPUTE_GATEWAY_PUBLIC_URL?.trim());
}

async function gatewayFetch(
  env: Env,
  path: string,
  init: RequestInit
): Promise<Response> {
  const publicBase = env.COMPUTE_GATEWAY_PUBLIC_URL?.trim().replace(/\/$/, "");
  if (publicBase) {
    const url = `${publicBase}${path.startsWith("/") ? path : `/${path}`}`;
    return fetch(url, init);
  }
  if (!env.COMPUTE_GATEWAY) {
    return new Response(null, { status: 503 });
  }
  return env.COMPUTE_GATEWAY.fetch(
    new Request(`https://compute-gateway${path.startsWith("/") ? path : `/${path}`}`, init)
  );
}

export function isComputeImageConvertEnabled(env: Env): boolean {
  const v = env.COMPUTE_IMAGE_CONVERT_ENABLED?.trim().toLowerCase();
  return v === "1" || v === "true" || v === "yes";
}

export interface DispatchImageConvertParams {
  jobId: string;
  inputGetUrl: string;
  outputPutUrl: string;
  format: ServerOutputFormat;
  quality: number;
  maxEdge: number;
  inputExt?: string;
  /** 監査ログ用（Compute Agent 側ファイル出力） */
  sourceFilename?: string;
  requestedByLabel?: string;
  requestedAt?: string;
}

export interface GatewayCapacityResult {
  ok: boolean;
  available: boolean;
  onlineNodes: number;
}

/** 画像変換キャパシティ（同期 dispatch 前の簡易チェック） */
export async function queryImageConvertCapacity(env: Env): Promise<GatewayCapacityResult> {
  if (!isComputeGatewayConfigured(env)) {
    return { ok: false, available: false, onlineNodes: 0 };
  }
  const secret = env.COMPUTE_GATEWAY_SECRET?.trim() ?? "";
  const response = await gatewayFetch(env, "/internal/capacity", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Compute-Gateway-Secret": secret,
    },
    body: JSON.stringify({ capability: COMPUTE_CAPABILITY_IMAGE_CONVERT }),
  });
  if (!response.ok) {
    return { ok: false, available: false, onlineNodes: 0 };
  }
  const data = (await response.json()) as { available?: boolean; online_nodes?: number };
  return {
    ok: true,
    available: Boolean(data.available),
    onlineNodes: Number(data.online_nodes ?? 0),
  };
}

/** 同期画像変換ジョブをゲートウェイ経由で Agent に割り当て */
export async function dispatchImageConvertJob(
  env: Env,
  params: DispatchImageConvertParams
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  if (!isComputeGatewayConfigured(env)) {
    return { ok: false, error: "compute gateway が設定されていません", status: 503 };
  }

  const secret = env.COMPUTE_GATEWAY_SECRET?.trim() ?? "";
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC * 1000
  );

  try {
    const response = await gatewayFetch(env, "/internal/dispatch", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Compute-Gateway-Secret": secret,
      },
      body: JSON.stringify({
        type: "image_convert",
        job_id: params.jobId,
        input_url: params.inputGetUrl,
        output_url: params.outputPutUrl,
        format: params.format,
        quality: params.quality,
        max_edge: params.maxEdge,
        input_ext: params.inputExt ?? "",
        source_filename: params.sourceFilename ?? "",
        requested_by_label: params.requestedByLabel ?? "",
        requested_at: params.requestedAt ?? "",
      }),
      signal: controller.signal,
    });

    if (response.status === 503) {
      return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
    }

    if (!response.ok) {
      let message = "画像変換に失敗しました";
      try {
        const data = (await response.json()) as { error?: string };
        if (data.error) message = data.error;
      } catch {
        /* ignore */
      }
      if (response.status === 504) {
        message = "変換がタイムアウトしました";
      }
      return { ok: false, error: message, status: response.status };
    }

    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return { ok: false, error: "変換がタイムアウトしました", status: 504 };
    }
    return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
  } finally {
    clearTimeout(timeout);
  }
}

export type DispatchBatchResult = {
  job_id: string;
  ok: boolean;
  error?: string;
};

/**
 * 複数ジョブを 1 回の DO リクエストで投入（DO はリクエスト直列化のため、
 * Hub から並列 HTTP すると実質 1 件ずつになる問題を回避）
 */
export async function dispatchImageConvertBatch(
  env: Env,
  jobs: DispatchImageConvertParams[],
  options?: { parallel?: number }
): Promise<
  | { ok: true; results: DispatchBatchResult[]; failed: number }
  | { ok: false; error: string; status: number; results?: DispatchBatchResult[] }
> {
  if (!isComputeGatewayConfigured(env)) {
    return { ok: false, error: "compute gateway が設定されていません", status: 503 };
  }
  if (jobs.length === 0) {
    return { ok: true, results: [], failed: 0 };
  }

  const secret = env.COMPUTE_GATEWAY_SECRET?.trim() ?? "";
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
  COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC * 1000 * Math.ceil(jobs.length / 16)
  );

  try {
    const response = await gatewayFetch(env, "/internal/dispatch-batch", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Compute-Gateway-Secret": secret,
      },
      body: JSON.stringify({
        parallel: options?.parallel ?? 16,
        jobs: jobs.map((params) => ({
          type: "image_convert",
          job_id: params.jobId,
          input_url: params.inputGetUrl,
          output_url: params.outputPutUrl,
          format: params.format,
          quality: params.quality,
          max_edge: params.maxEdge,
          input_ext: params.inputExt ?? "",
          source_filename: params.sourceFilename ?? "",
          requested_by_label: params.requestedByLabel ?? "",
          requested_at: params.requestedAt ?? "",
        })),
      }),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => ({}))) as {
      error?: string;
      results?: DispatchBatchResult[];
      failed?: number;
    };

    if (response.status === 503) {
      return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
    }

    if (!response.ok) {
      let message = data.error || "画像変換に失敗しました";
      if (response.status === 504) message = "変換がタイムアウトしました";
      return {
        ok: false,
        error: message,
        status: response.status,
        results: data.results,
      };
    }

    return {
      ok: true,
      results: data.results ?? [],
      failed: Number(data.failed ?? 0),
    };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return { ok: false, error: "変換がタイムアウトしました", status: 504 };
    }
    return { ok: false, error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, status: 503 };
  } finally {
    clearTimeout(timeout);
  }
}