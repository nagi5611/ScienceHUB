/**
 * Meshy API v2 クライアント
 */

const MESHY_BASE = "https://api.meshy.ai";

export type MeshyMode = "print" | "lowpoly" | "ugc";

export interface MeshyTask {
  id: string;
  status: string;
  progress?: number;
  output?: {
    model_urls?: { glb?: string };
    thumbnail_url?: string;
  };
  task_error?: { message?: string };
}

export async function meshyCreate(
  apiKey: string,
  path: string,
  body: Record<string, unknown>
): Promise<{ task: MeshyTask }> {
  const response = await fetch(`${MESHY_BASE}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as {
    message?: string;
  };
  if (!response.ok) {
    const message =
      typeof data.message === "string" ? data.message : JSON.stringify(data);
    throw new Error(`Meshy ${response.status}: ${message}`);
  }
  return { task: data as MeshyTask };
}

export async function meshyGetTask(
  apiKey: string,
  taskId: string
): Promise<MeshyTask> {
  const response = await fetch(`${MESHY_BASE}/openapi/v2/tasks/${taskId}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const task = (await response.json()) as MeshyTask & { message?: string };
  if (!response.ok) {
    throw new Error(`Meshy poll ${response.status}: ${task.message ?? ""}`);
  }
  return task;
}

/** Workers 向け: 巨大画像でも spread / 単一バイナリ文字列で落ちない Base64 data URI */
export function toDataUri(mime: string, bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let base64 = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    let binary = "";
    for (let j = 0; j < slice.length; j++) {
      binary += String.fromCharCode(slice[j]!);
    }
    base64 += btoa(binary);
  }
  return `data:${mime};base64,${base64}`;
}

export function buildImageTo3dBody(opts: {
  mode: MeshyMode;
  imageDataUri: string;
  texturePrompt?: string;
  printWithColor?: boolean;
  smartTopology?: "meshy-t2" | "meshy-t2.5";
  targetPolycount?: number;
}): Record<string, unknown> {
  const base: Record<string, unknown> = {
    image_url: opts.imageDataUri,
    target_formats: ["glb"],
    should_remesh: false,
  };

  if (opts.mode === "print") {
    base.ai_model = "meshy-7.1";
    base.should_texture = Boolean(opts.printWithColor);
    if (opts.printWithColor) {
      base.texture_model = "meshy-7";
      if (opts.texturePrompt) base.texture_prompt = opts.texturePrompt;
    }
    return base;
  }

  if (opts.mode === "lowpoly") {
    const aiModel = opts.smartTopology ?? "meshy-t2.5";
    return {
      ...base,
      ai_model: aiModel,
      target_polycount: opts.targetPolycount ?? 4000,
      should_texture: true,
      texture_model: "meshy-n1",
      texture_image_url: opts.imageDataUri,
    };
  }

  return {
    ...base,
    ai_model: "meshy-t2",
    target_polycount: opts.targetPolycount ?? 4000,
    should_texture: true,
    texture_model: "meshy-n1",
    texture_image_url: opts.imageDataUri,
  };
}

export function glbUrlFromTask(task: MeshyTask): string | null {
  const glb = task.output?.model_urls?.glb;
  return typeof glb === "string" ? glb : null;
}