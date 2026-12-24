/**
 * サーバー画像変換バッチ — NDJSON ストリーム応答
 */

import type { Env } from "../types";
import type { SessionUser } from "../types";
import { mapPool } from "../async-pool";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../compute/audit-label";
import {
  COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE,
  SERVER_IMAGE_CONVERT_PARALLEL,
} from "../compute/constants";
import {
  convertServerImageViaCompute,
  type DispatchServerImageConvertParams,
} from "../compute/dispatch-image";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../compute/gateway-client";
import {
  isServerConvertFile,
  parseServerOutputFormat,
  type ServerOutputFormat,
} from "./cloudflare-images";
import { convertServerImageViaCloudflareWorker } from "./server-convert-cf";

export type BatchNdjsonLine =
  | {
      index: number;
      filename: string;
      ok: true;
      mime: string;
      data: string;
    }
  | {
      index: number;
      filename: string;
      ok: false;
      error: string;
    };

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  const chunk = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export interface ServerImageBatchItem {
  file: File;
  index: number;
}

/** 変換開始と同時に受け取ったファイルをキュー付きで並列変換し NDJSON で返す */
export function createServerImageBatchNdjsonResponse(
  env: Env,
  user: SessionUser,
  hubOrigin: string,
  items: ServerImageBatchItem[],
  format: ServerOutputFormat,
  quality: number,
  maxEdge: number
): Response {
  const useCompute = isComputeImageConvertEnabled(env);
  if (useCompute && !isComputeGatewayConfigured(env)) {
    return Response.json({ error: COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE }, { status: 503 });
  }
  if (!useCompute && !env.IMAGE_CONVERTER) {
    return Response.json(
      { error: "サーバー変換は現在利用できません（image-converter Worker 未設定）" },
      { status: 503 }
    );
  }

  const requestedByLabel = buildComputeConvertRequestedByLabel(user);
  const requestedAt = new Date().toISOString();
  const encoder = new TextEncoder();
  const parallel = SERVER_IMAGE_CONVERT_PARALLEL;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const writeLine = (line: BatchNdjsonLine) => {
        controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`));
      };

      try {
        await mapPool(items, parallel, async (item) => {
          const filename = sanitizeComputeConvertFilename(item.file.name);
          const base = { index: item.index, filename };

          if (!isServerConvertFile(item.file.name, item.file.type)) {
            writeLine({ ...base, ok: false, error: "この API で変換できる形式ではありません" });
            return;
          }

          let result:
            | { ok: true; body: ArrayBuffer; mime: string }
            | { ok: false; error: string; status: number };

          if (useCompute) {
            const params: DispatchServerImageConvertParams = {
              file: item.file,
              format,
              quality,
              maxEdge,
              sourceFilename: filename,
              requestedByLabel,
              requestedAt,
            };
            result = await convertServerImageViaCompute(env, params, hubOrigin);
          } else {
            result = await convertServerImageViaCloudflareWorker(
              env,
              item.file,
              format,
              quality,
              maxEdge
            );
          }

          if (!result.ok) {
            writeLine({ ...base, ok: false, error: result.error });
            return;
          }

          writeLine({
            ...base,
            ok: true,
            mime: result.mime,
            data: arrayBufferToBase64(result.body),
          });
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : "バッチ変換に失敗しました";
        writeLine({
          index: -1,
          filename: "",
          ok: false,
          error: message,
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}

export function parseBatchOutputFormat(value: string): ServerOutputFormat | null {
  return parseServerOutputFormat(value);
}