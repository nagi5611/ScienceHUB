/**
 * Cloudflare Images Worker への単体サーバー変換
 */

import type { Env } from "../types";
import {
  getServerOutputMime,
  type ServerOutputFormat,
} from "./cloudflare-images";

export type CfServerImageConvertResult =
  | { ok: true; body: ArrayBuffer; mime: string }
  | { ok: false; error: string; status: number };

/** IMAGE_CONVERTER binding で 1 ファイル変換 */
export async function convertServerImageViaCloudflareWorker(
  env: Env,
  file: File,
  format: ServerOutputFormat,
  quality: number,
  maxEdge: number
): Promise<CfServerImageConvertResult> {
  if (!env.IMAGE_CONVERTER) {
    return {
      ok: false,
      error: "サーバー変換は現在利用できません（image-converter Worker 未設定）",
      status: 503,
    };
  }

  const forwardForm = new FormData();
  forwardForm.append("file", file);
  forwardForm.append("format", format);
  forwardForm.append("quality", String(quality));
  forwardForm.append("maxEdge", String(maxEdge));

  const headers = new Headers();
  const secret = env.IMAGE_CONVERTER_WORKER_SECRET?.trim();
  if (secret) {
    headers.set("X-Image-Converter-Secret", secret);
  }

  const workerResponse = await env.IMAGE_CONVERTER.fetch(
    new Request("https://image-converter/convert", {
      method: "POST",
      headers,
      body: forwardForm,
    })
  );

  if (!workerResponse.ok) {
    let message = "Cloudflare Images での変換に失敗しました";
    try {
      const data = (await workerResponse.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      /* ignore */
    }
    return {
      ok: false,
      error: message,
      status: workerResponse.status === 401 ? 502 : workerResponse.status,
    };
  }

  const body = await workerResponse.arrayBuffer();
  return { ok: true, body, mime: getServerOutputMime(format) };
}