/**
 * ポーリングごとに Meshy タスクを 1 ステップ進める
 */

import {
  glbUrlFromTask,
  meshyCreate,
  meshyGetTask,
  type MeshyTask,
} from "./client";
import type { Env } from "../types";
import {
  getMeshyJob,
  jobDeliveryPath,
  jobToJson,
  parsePayload,
  updateMeshyJob,
  type MeshyJobRow,
} from "./jobs";
import { persistJobGlbToR2 } from "./output-storage";
import { persistJobThumbnailToR2 } from "./thumbnail-storage";

function terminalFailed(task: MeshyTask): string {
  return task.task_error?.message ?? task.status;
}

/**
 * @returns Response JSON body fields for client
 */
async function completeJobWithGlb(
  env: Env,
  db: D1Database,
  row: MeshyJobRow,
  payload: ReturnType<typeof parsePayload>,
  task: { id: string; output?: { thumbnail_url?: string } },
  meshyGlbUrl: string | null
): Promise<void> {
  if (!meshyGlbUrl) {
    await updateMeshyJob(db, row.id, {
      status: "failed",
      error: "3D モデルファイルの URL を取得できませんでした",
      active_task_id: null,
    });
    return;
  }

  let outputR2Key: string;
  try {
    outputR2Key = await persistJobGlbToR2(env, row.id, meshyGlbUrl);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "R2 への保存に失敗しました";
    await updateMeshyJob(db, row.id, {
      status: "failed",
      error: msg,
      active_task_id: null,
    });
    return;
  }

  const thumbnailR2Key = await persistJobThumbnailToR2(
    env,
    row.id,
    task.output?.thumbnail_url
  );

  const nextPayload = {
    ...payload,
    lastMeshyTaskId: task.id,
    outputR2Key,
  };
  await updateMeshyJob(db, row.id, {
    status: "succeeded",
    phase: "done",
    progress: 100,
    message: "完了",
    glb_url: jobDeliveryPath(row.id),
    thumbnail_r2_key: thumbnailR2Key,
    thumbnail_url: thumbnailR2Key ? null : (task.output?.thumbnail_url ?? null),
    active_task_id: null,
    output_r2_key: outputR2Key,
    payload: nextPayload,
  });
}

export async function advanceMeshyJob(
  env: Env,
  db: D1Database,
  apiKey: string,
  row: MeshyJobRow,
  depth = 0
): Promise<ReturnType<typeof jobToJson>> {
  if (row.status === "succeeded" || row.status === "failed") {
    return jobToJson(row);
  }

  let payload: ReturnType<typeof parsePayload>;
  try {
    payload = parsePayload(row);
  } catch (e) {
    const err = e instanceof Error ? e : new Error(String(e));
    console.error("meshy job payload parse failed:", row.id, err.stack);
    throw err;
  }
  const taskId = row.active_task_id;
  if (!taskId) {
    await updateMeshyJob(db, row.id, {
      status: "failed",
      error: "active_task_id がありません",
    });
    const updated = await getMeshyJob(db, row.id, row.user_id);
    return jobToJson(updated!);
  }

  const task = await meshyGetTask(apiKey, taskId);
  const progress = task.progress ?? row.progress;

  if (task.status === "PENDING" || task.status === "IN_PROGRESS") {
    await updateMeshyJob(db, row.id, {
      progress,
      message: `${row.phase}: ${task.status}`,
    });
    const updated = await getMeshyJob(db, row.id, row.user_id);
    return jobToJson(updated!);
  }

  if (task.status !== "SUCCEEDED") {
    await updateMeshyJob(db, row.id, {
      status: "failed",
      error: terminalFailed(task),
      progress,
    });
    const updated = await getMeshyJob(db, row.id, row.user_id);
    return jobToJson(updated!);
  }

  if (row.phase === "image_to_3d") {
    if (payload.mode === "print" && payload.runPrintPipeline) {
      const { task: analyzeCreated } = await meshyCreate(
        apiKey,
        "/openapi/v2/print/analyze",
        { input_task_id: task.id }
      );
      await updateMeshyJob(db, row.id, {
        phase: "print_analyze",
        active_task_id: analyzeCreated.id,
        progress: 0,
        message: "印刷適性を解析中…",
      });
    } else {
      await completeJobWithGlb(env, db, row, payload, task, glbUrlFromTask(task));
    }
  } else if (row.phase === "print_analyze") {
    const { task: repairCreated } = await meshyCreate(
      apiKey,
      "/openapi/v2/print/repair",
      { input_task_id: task.id }
    );
    await updateMeshyJob(db, row.id, {
      phase: "print_repair",
      active_task_id: repairCreated.id,
      progress: 0,
      message: "印刷向けに修復中…",
    });
  } else if (row.phase === "print_repair") {
    await completeJobWithGlb(env, db, row, payload, task, glbUrlFromTask(task));
  } else if (row.phase === "uv_unwrap" || row.phase === "retexture") {
    await completeJobWithGlb(env, db, row, payload, task, glbUrlFromTask(task));
  }

  const updated = await getMeshyJob(db, row.id, row.user_id);
  if (updated && updated.status === "running" && depth < 4) {
    return advanceMeshyJob(env, db, apiKey, updated, depth + 1);
  }
  return jobToJson(updated!);
}