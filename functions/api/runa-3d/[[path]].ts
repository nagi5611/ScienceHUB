/**
 * RUNA-3D 生成 API（外部ベンダー名はクライアントに露出しない）
 * POST /api/runa-3d/generate  GET /api/runa-3d/jobs/:id
 */

import type { Env } from "../../lib/types";
import { createId, jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import { RUNA_3D_APP_SLUG } from "../../lib/meshy/constants";
import {
  buildImageTo3dBody,
  buildMultiImageTo3dBody,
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
  jobToJson,
  listMeshyJobsForUser,
  updateMeshyJob,
} from "../../lib/meshy/jobs";
import { deleteMeshyJobForUser } from "../../lib/meshy/job-delete";
import { runMeshyJobUntilSettled } from "../../lib/meshy/background";
import { startJobPrintFix } from "../../lib/meshy/print-fix";
import { startJobUvUnwrap } from "../../lib/meshy/uv-unwrap";
import {
  startJobRetexture,
  uploadRetextureReferenceImage,
} from "../../lib/meshy/retexture";

const MAX_JOB_TITLE_LEN = 48;
import { generateMeshyJobTitle } from "../../lib/meshy/title-generate";
import { streamMeshyJobGlb } from "../../lib/meshy/glb-proxy";
import { streamRuna3dJobThumbnail } from "../../lib/meshy/thumbnail-proxy";

function runa3dPathSegments(path: string | string[] | undefined): string[] {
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

async function requireRuna3dAccess(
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

const MAX_RUNA3D_IMAGE_BYTES = 20 * 1024 * 1024;
const RUNA3D_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function collectGenerateImageFiles(formData: FormData): File[] {
  const multi = formData
    .getAll("images")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (multi.length) return multi;
  const one = formData.get("image");
  if (one instanceof File && one.size) return [one];
  return [];
}

function validateRuna3dImageFile(file: File): string | null {
  if (file.size > MAX_RUNA3D_IMAGE_BYTES) {
    return "画像は 20MB 以下にしてください";
  }
  const type = file.type || "image/png";
  if (!RUNA3D_IMAGE_TYPES.has(type)) {
    return "JPG・PNG・WebP のみ対応しています";
  }
  return null;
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

async function handlePostProcessStart(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string },
  start: (
    db: D1Database,
    apiKey: string,
    row: Awaited<ReturnType<typeof getMeshyJob>>
  ) => Promise<NonNullable<Awaited<ReturnType<typeof getMeshyJob>>>>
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
    const working = await start(db, apiKey, row);
    scheduleMeshyJobWorker(context, jobId, access.userId);
    return Response.json(jobToJson(working));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "処理の開始に失敗しました";
    const status = /のみ|保存されていません|必要です|再生成/.test(msg) ? 400 : 502;
    return jsonError(msg, status);
  }
}

async function handlePrintFix(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string }
): Promise<Response> {
  return handlePostProcessStart(context, jobId, access, (db, apiKey, row) =>
    startJobPrintFix(db, apiKey, row!)
  );
}

async function handleUvUnwrap(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string }
): Promise<Response> {
  return handlePostProcessStart(context, jobId, access, (db, apiKey, row) =>
    startJobUvUnwrap(db, apiKey, row!)
  );
}

async function handleRetexture(
  context: Parameters<PagesFunction<Env>>[0],
  jobId: string,
  access: { userId: string }
): Promise<Response> {
  const contentType = context.request.headers.get("content-type") ?? "";
  let texturePrompt = "";
  let useSourceImage = false;
  let referenceImageUrl = "";

  if (contentType.includes("multipart/form-data")) {
    let formData: FormData;
    try {
      formData = await context.request.formData();
    } catch {
      return jsonError("multipart の読み取りに失敗しました", 400);
    }
    texturePrompt = formData.get("texturePrompt")?.toString().trim() ?? "";
    useSourceImage =
      formData.get("useSourceImage") === "true" ||
      formData.get("useSourceImage") === "1";
    const ref = formData.get("referenceImage");
    if (ref instanceof File && ref.size > 0) {
      if (ref.size > 20 * 1024 * 1024) {
        return jsonError("参照画像は 20MB 以下にしてください", 400);
      }
      const mime = ref.type || "image/png";
      if (!RUNA3D_IMAGE_TYPES.has(mime)) {
        return jsonError("JPG・PNG・WebP のみ対応しています", 400);
      }
      try {
        const bytes = new Uint8Array(await ref.arrayBuffer());
        referenceImageUrl = await uploadRetextureReferenceImage(
          context.env,
          context.request,
          bytes,
          mime
        );
      } catch (e) {
        return jsonError(
          e instanceof Error ? e.message : "参照画像のアップロードに失敗しました",
          502
        );
      }
    }
  } else {
    let body: { texturePrompt?: unknown; useSourceImage?: unknown };
    try {
      body = (await context.request.json()) as typeof body;
    } catch {
      body = {};
    }
    texturePrompt =
      typeof body.texturePrompt === "string" ? body.texturePrompt.trim() : "";
    useSourceImage = body.useSourceImage === true;
  }

  if (referenceImageUrl && texturePrompt) {
    return jsonError(
      "テキストと参照画像は同時には送れません。どちらか一方を選んでください",
      400
    );
  }

  return handlePostProcessStart(context, jobId, access, (db, apiKey, row) =>
    startJobRetexture(context.env, db, apiKey, row!, {
      texturePrompt: referenceImageUrl ? "" : texturePrompt,
      textureImageUrl: referenceImageUrl || undefined,
      useSourceImage: referenceImageUrl ? false : useSourceImage,
    })
  );
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const access = await requireRuna3dAccess(context.request, context.env);
  if (access instanceof Response) return access;

  const segments = runa3dPathSegments(context.params.path);
  if (segments[0] === "jobs" && segments[1] && segments[2] === "print-fix") {
    return handlePrintFix(context, segments[1], access);
  }
  if (segments[0] === "jobs" && segments[1] && segments[2] === "uv-unwrap") {
    return handleUvUnwrap(context, segments[1], access);
  }
  if (segments[0] === "jobs" && segments[1] && segments[2] === "retexture") {
    return handleRetexture(context, segments[1], access);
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

  const imageFiles = collectGenerateImageFiles(formData);
  if (!imageFiles.length) {
    return jsonError("image または images ファイルが必要です", 400);
  }
  if (imageFiles.length > 4) {
    return jsonError("画像は最大 4 枚までです", 400);
  }
  for (const file of imageFiles) {
    const err = validateRuna3dImageFile(file);
    if (err) return jsonError(err, 400);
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
  const topoRaw = formData.get("smartTopology")?.toString();
  const smartTopology =
    topoRaw === "t2" || topoRaw === "meshy-t2" ? "meshy-t2" : "meshy-t2.5";
  const targetPolycount =
    Number(formData.get("targetPolycount")?.toString()) || 4000;

  if (mode === "print" && texturePrompt && !printWithColor) {
    return jsonError("テクスチャプロンプトはカラー印刷時のみ使えます", 400);
  }

  try {
    const imageUrls: string[] = [];
    const inputR2Keys: string[] = [];
    for (const file of imageFiles) {
      const mime = file.type || "image/png";
      const bytes = new Uint8Array(await file.arrayBuffer());
      const inputId = createId("runa3d_in");
      try {
        const stored = await uploadMeshyInputImage(
          context.env,
          context.request,
          inputId,
          bytes,
          mime
        );
        if (
          stored.imageUrl.startsWith("data:") ||
          (!stored.imageUrl.startsWith("http://") &&
            !stored.imageUrl.startsWith("https://"))
        ) {
          return jsonError("入力画像の公開 URL を生成できませんでした", 502);
        }
        imageUrls.push(stored.imageUrl);
        inputR2Keys.push(stored.r2Key);
      } catch (e) {
        return jsonError(
          e instanceof Error
            ? `画像のアップロードに失敗しました: ${e.message}`
            : "画像のアップロードに失敗しました",
          502
        );
      }
    }

    const useMultiImage = imageUrls.length > 1;
    const body = useMultiImage
      ? buildMultiImageTo3dBody({
          mode,
          imageUrls,
          texturePrompt,
          printWithColor,
        })
      : buildImageTo3dBody({
          mode,
          imageUrl: imageUrls[0]!,
          texturePrompt,
          printWithColor,
          smartTopology,
          targetPolycount,
        });

    const meshyPath = useMultiImage
      ? "/openapi/v2/multi-image-to-3d"
      : "/openapi/v2/image-to-3d";

    let created;
    try {
      created = await meshyCreate(apiKey, meshyPath, body);
    } catch (e) {
      return jsonError(
        e instanceof Error ? e.message : "3D 生成リクエストに失敗しました",
        502
      );
    }

    const meshyTaskId = created.task?.id;
    if (!meshyTaskId) {
      return jsonError("生成タスク ID を取得できませんでした", 502);
    }

    const jobId = createId("runa3d_job");
    const db = getDb(context.env);
    await insertMeshyJob(db, {
      id: jobId,
      userId: access.userId,
      message: useMultiImage
        ? "Multi-Image to 3D を開始しました"
        : "Image-to-3D を開始しました",
      payload: {
        mode,
        runPrintPipeline: mode === "print" && runPrintPipeline,
        multiImage: useMultiImage,
        inputR2Key: inputR2Keys[0],
        inputR2Keys,
      },
      activeTaskId: meshyTaskId,
    });

    scheduleMeshyJobWorker(context, jobId, access.userId);

    return Response.json({ jobId });
  } catch (e) {
    const err = e instanceof Error ? e : new Error(String(e));
    console.error("runa3d generate failed:", err.message, err.stack);
    return jsonError(err.message || "生成リクエストの処理に失敗しました", 500);
  }
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const segments = runa3dPathSegments(context.params.path);

  if (segments[0] === "input" && segments[1]) {
    return streamMeshyInputImage(context.env, decodeURIComponent(segments[1]));
  }

  const access = await requireRuna3dAccess(context.request, context.env);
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

  if (segments[2] === "model" || segments[2] === "glb") {
    return streamMeshyJobGlb(context.env, row);
  }

  if (segments[2] === "thumbnail") {
    return streamRuna3dJobThumbnail(context.env, db, row);
  }

  if (row.status === "running") {
    scheduleMeshyJobWorker(context, jobId, access.userId);
  }

  return Response.json(jobToJson(row));
};

export const onRequestPatch: PagesFunction<Env> = async (context) => {
  const access = await requireRuna3dAccess(context.request, context.env);
  if (access instanceof Response) return access;

  const segments = runa3dPathSegments(context.params.path);
  if (segments[0] !== "jobs" || !segments[1] || segments[2]) {
    return jsonError("Not found", 404);
  }
  const jobId = segments[1];

  let body: { title?: unknown; pinned?: unknown };
  try {
    body = (await context.request.json()) as { title?: unknown; pinned?: unknown };
  } catch {
    return jsonError("JSON が必要です", 400);
  }

  const db = getDb(context.env);
  const row = await getMeshyJob(db, jobId, access.userId);
  if (!row) {
    return jsonError("ジョブが見つかりません", 404);
  }

  const patch: Parameters<typeof updateMeshyJob>[2] = {};
  if (body.title !== undefined) {
    if (typeof body.title !== "string") {
      return jsonError("title は文字列で指定してください", 400);
    }
    const title = body.title.trim().replace(/\s+/g, " ");
    if (!title) return jsonError("タイトルを空にはできません", 400);
    if (title.length > MAX_JOB_TITLE_LEN) {
      return jsonError(`タイトルは ${MAX_JOB_TITLE_LEN} 文字以内にしてください`, 400);
    }
    patch.title = title;
  }
  if (body.pinned !== undefined) {
    if (typeof body.pinned !== "boolean") {
      return jsonError("pinned は true/false で指定してください", 400);
    }
    patch.pinned_at = body.pinned ? Math.floor(Date.now() / 1000) : null;
  }

  if (body.title === undefined && body.pinned === undefined) {
    return jsonError("更新する項目がありません", 400);
  }

  await updateMeshyJob(db, jobId, patch);
  const updated = await getMeshyJob(db, jobId, access.userId);
  if (!updated) {
    return jsonError("ジョブが見つかりません", 404);
  }
  return Response.json(jobHistoryToJson(updated));
};

export const onRequestDelete: PagesFunction<Env> = async (context) => {
  const access = await requireRuna3dAccess(context.request, context.env);
  if (access instanceof Response) return access;

  const segments = runa3dPathSegments(context.params.path);
  if (segments[0] !== "jobs" || !segments[1] || segments[2]) {
    return jsonError("Not found", 404);
  }
  const jobId = segments[1];

  const db = getDb(context.env);
  const deleted = await deleteMeshyJobForUser(
    context.env,
    db,
    jobId,
    access.userId
  );
  if (!deleted) {
    return jsonError("ジョブが見つかりません", 404);
  }
  return Response.json({ ok: true, jobId });
};