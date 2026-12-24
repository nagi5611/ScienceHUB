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
import {
  createComputeJobId,
  deleteComputeJobObjects,
  resolveComputeJobUrls,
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

/** self-hosted Compute Agent で HEIC 等を変換 */
export async function dispatchServerImageConvertViaCompute(
  env: Env,
  params: DispatchServerImageConvertParams,
  hubOrigin: string
): Promise<Response> {
  const capacity = await queryImageConvertCapacity(env);
  if (!capacity.ok || !capacity.available) {
    return Response.json({ error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE }, { status: 503 });
  }

  const jobId = createComputeJobId();
  const mime = getServerOutputMime(params.format);
  let inputKey = "";
  let outputKey = "";

  try {
    const presigned = await resolveComputeJobUrls(env, jobId, hubOrigin, {
      outputContentType: mime,
    });
    inputKey = presigned.inputKey;
    outputKey = presigned.outputKey;

    await env.FILES.put(inputKey, params.file.stream(), {
      httpMetadata: { contentType: params.file.type || "application/octet-stream" },
    });

    const dispatched = await dispatchImageConvertJob(env, {
      jobId,
      inputGetUrl: presigned.inputGetUrl,
      outputPutUrl: presigned.outputPutUrl,
      format: params.format,
      quality: params.quality,
      maxEdge: params.maxEdge,
      inputExt: getFileExtension(params.file.name),
      sourceFilename: params.sourceFilename,
      requestedByLabel: params.requestedByLabel,
      requestedAt: params.requestedAt,
    });

    if (!dispatched.ok) {
      return Response.json({ error: dispatched.error }, { status: dispatched.status });
    }

    const output = await env.FILES.get(outputKey);
    if (!output) {
      return Response.json({ error: "変換結果が見つかりません" }, { status: 502 });
    }

    const body = await output.arrayBuffer();
    if (!body.byteLength) {
      return Response.json({ error: "変換結果が空です" }, { status: 502 });
    }

    return new Response(body, {
      headers: {
        "Content-Type": mime,
        "Cache-Control": "private, no-store",
      },
    });
  } finally {
    if (inputKey || outputKey) {
      await deleteComputeJobObjects(env, inputKey, outputKey);
    }
  }
}