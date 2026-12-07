/**
 * Meshy Image-to-3D API
 * POST /api/meshy/generate  GET /api/meshy/jobs/:id
 */

import type { Env } from "../../lib/types";
import { createId, jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import { RUNA_3D_APP_SLUG } from "../../lib/meshy/constants";
import {
  buildImageTo3dBody,
  meshyCreate,
  type MeshyMode,
} from "../../lib/meshy/client";
import {
  streamMeshyInputImage,
  uploadMeshyInputImage,
} from "../../lib/meshy/input-image";
import {
  getMeshyJob,
  insertMeshyJob,
  jobHistoryToJson,
  listMeshyJobsForUser,
} from "../../lib/meshy/jobs";
import { runMeshyJobUntilSettled } from "../../lib/meshy/background";
import { jobToJson } from "../../lib/meshy/jobs";
import { startJobPrintFix } from "../../lib/meshy/print-fix";
import { generateMeshyJobTitle } from "../../lib/meshy/title-generate";
import { streamMeshyJobGlb } from "../../lib/meshy/glb-proxy";

function meshyPathSegments(path: string | string[] | undefined): string[] {
  if (Array.isArray(path)) return path.filter(Boolean);
  return (path ?? "").split("/").filter(Boolean);
}

function meshyApiKey(env: Env): string {
  const key = env.MESHY_API_KEY?.trim();
  if (!key) {
    throw new Error(
      "MESHY_API_KEY が未設定です（Pages シークレットを設定してください）"
    );
  }
  return key;
}

async function requireMeshyAccess(
  request: Request,
  env: Env
): Promise<Response | { userId: string }> {
  const auth = await requireUser(request, env);
  if (auth instanceof Response) return auth;
  const db = getDb(env);
  const allowed = await canUserAccessApp(db, auth.id, RUNA_3D_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
  }
  return { userId: auth.id };
}

function scheduleMeshyJobWorker(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  userId: string
): void {
  context.waitUntil(
    runMeshyJobUntilSettled(context.env, jobId, userId).catch((e) => {
      console.error("meshy job worker failed:", jobId, e);
    })
  );
}

async function handleGenerateTitle(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string }
): Promise<Response> {
  const db = getDb(context.env);
  const row = await getMeshyJob(db, jobId, access.userId);
  if (!row) {
    return jsonError("ジョブが見つかりません", 404);
  }

  try {
    const generated = await generateMeshyJobTitle(context.env, db, row);
    const updated = await getMeshyJob(db, jobId, access.userId);
    return Response.json({
      title: generated.title,
      chatLogId: generated.chatLogId,
      job: updated ? jobToJson(updated) : null,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "タイトル生成に失敗しました";
    const status = /未設定|紐づいていません/.test(msg) ? 503 : 502;
    return jsonError(msg, status);
  }
}

async function handlePrintFix(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string }
): Promise<Response> {
  let apiKey: string;
  try {
    apiKey = meshyApiKey(context.env);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "設定エラー", 503);
  }

  const db = getDb(context.env);
  const row = await getMeshyJob(db, jobId, access.userId);
  if (!row) {
    return jsonError("ジョブが見つかりません", 404);
  }

  try {
    const working = await startJobPrintFix(db, apiKey, row);
    scheduleMeshyJobWorker(context, jobId, access.userId);
    return Response.json(jobToJson(working));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "印刷修正の開始に失敗しました";
    const status = /のみ|保存されていません/.test(msg) ? 400 : 502;
    return jsonError(msg, status);
  }
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const access = await requireMeshyAccess(context.request, context.env);
  if (access instanceof Response) return access;

  const segments = meshyPathSegments(context.params.path);
  if (segments[0] === "jobs" && segments[1] && segments[2] === "print-fix") {
    return handlePrintFix(context, segments[1], access);
  }
  if (segments[0] === "jobs" && segments[1] && segments[2] === "generate-title") {
    return handleGenerateTitle(context, segments[1], access);
  }
  if (segments.join("/") !== "generate") {
    return jsonError("Not found", 404);
  }

  let apiKey: string;
  try {
    apiKey = meshyApiKey(context.env);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "設定エラー", 503);
  }

  let formData: FormData;
  try {
    formData = await context.request.formData();
  } catch {
    return jsonError("multipart/form-data で送信してください", 400);
  }

  const file = formData.get("image");
  if (!(file instanceof File) || !file.size) {
    return jsonError("image ファイルが必要です", 400);
  }
  if (file.size > 20 * 1024 * 1024) {
    return jsonError("画像は 20MB 以下にしてください", 400);
  }

  const mode = (formData.get("mode")?.toString() ?? "ugc") as MeshyMode;
  if (!["print", "lowpoly", "ugc"].includes(mode)) {
    return jsonError("mode が不正です", 400);
  }

  const texturePrompt = formData.get("texturePrompt")?.toString().trim() ?? "";
  const printWithColor =
    formData.get("printWithColor") === "true" ||
    formData.get("printWithColor") === "1";
  const runPrintPipeline =
    formData.get("runPrintPipeline") === "true" ||
    formData.get("runPrintPipeline") === "1";
  const smartTopology =
    formData.get("smartTopology")?.toString() === "meshy-t2"
      ? "meshy-t2"
      : "meshy-t2.5";
  const targetPolycount =
    Number(formData.get("targetPolycount")?.toString()) || 4000;

  if (mode === "print" && texturePrompt && !printWithColor) {
    return jsonError("テクスチャプロンプトはカラー印刷時のみ使えます", 400);
  }

  try {
    const mime = file.type || "image/png";
    const bytes = new Uint8Array(await file.arrayBuffer());
    const inputId = createId("meshy_in");
    let imageUrl: string;
    let inputR2Key: string;
    try {
      const stored = await uploadMeshyInputImage(
        context.env,
        context.request,
        inputId,
        bytes,
        mime
      );
      imageUrl = stored.imageUrl;
      inputR2Key = stored.r2Key;
    } catch (e) {
      return jsonError(
        e instanceof Error
          ? `画像のアップロードに失敗しました: ${e.message}`
          : "画像のアップロードに失敗しました",
        502
      );
    }

    if (
      imageUrl.startsWith("data:") ||
      (!imageUrl.startsWith("http://") && !imageUrl.startsWith("https://"))
    ) {
      return jsonError("Meshy 用の公開画像 URL を生成できませんでした", 502);
    }

    const body = buildImageTo3dBody({
      mode,
      imageUrl,
      texturePrompt,
      printWithColor,
      smartTopology,
      targetPolycount,
    });

    let created;
    try {
      created = await meshyCreate(apiKey, "/openapi/v2/image-to-3d", body);
    } catch (e) {
      return jsonError(
        e instanceof Error ? e.message : "Meshy リクエストに失敗しました",
        502
      );
    }

    const meshyTaskId = created.task?.id;
    if (!meshyTaskId) {
      return jsonError("Meshy がタスク ID を返しませんでした", 502);
    }

    const jobId = createId("meshy_job");
    const db = getDb(context.env);
    await insertMeshyJob(db, {
      id: jobId,
      userId: access.userId,
      payload: {
        mode,
        runPrintPipeline: mode === "print" && runPrintPipeline,
        inputR2Key,
      },
      activeTaskId: meshyTaskId,
    });

    scheduleMeshyJobWorker(context, jobId, access.userId);

    return Response.json({ jobId });
  } catch (e) {
    const err = e instanceof Error ? e : new Error(String(e));
    console.error("meshy generate failed:", err.message, err.stack);
    return jsonError(err.message || "生成リクエストの処理に失敗しました", 500);
  }
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const segments = meshyPathSegments(context.params.path);

  if (segments[0] === "input" && segments[1]) {
    return streamMeshyInputImage(context.env, decodeURIComponent(segments[1]));
  }

  const access = await requireMeshyAccess(context.request, context.env);
  if (access instanceof Response) return access;

  const db = getDb(context.env);

  if (segments[0] === "jobs" && segments.length === 1) {
    const url = new URL(context.request.url);
    const limitParam = Number(url.searchParams.get("limit"));
    const limit = Number.isFinite(limitParam) ? limitParam : 24;
    const rows = await listMeshyJobsForUser(db, access.userId, limit);
    return Response.json({ jobs: rows.map(jobHistoryToJson) });
  }

  if (segments[0] !== "jobs" || !segments[1]) {
    return jsonError("Not found", 404);
  }
  const jobId = segments[1];
  const row = await getMeshyJob(db, jobId, access.userId);
  if (!row) {
    return jsonError("ジョブが見つかりません", 404);
  }

  if (segments[2] === "glb") {
    return streamMeshyJobGlb(context.env, row);
  }

  if (row.status === "running") {
    scheduleMeshyJobWorker(context, jobId, access.userId);
  }

  return Response.json(jobToJson(row));
};