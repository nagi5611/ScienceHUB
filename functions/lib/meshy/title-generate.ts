/**
 * 入力画像から GPT-6 Luna で生成モデルタイトルを付ける
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { isRunaLlmAvailable } from "../3dprintmanual-qa/runa-llm";
import { runaChatCompletion, type ChatMessage } from "../runa/openai";
import { toDataUri } from "./client";
import {
  appendMeshyChatLogMessage,
  ensureMeshyJobChatLog,
} from "./chat-log";
import { parsePayload, updateMeshyJob, type MeshyJobRow } from "./jobs";

const TITLE_MODEL = "openai/gpt-6-luna";
const MAX_TITLE_LEN = 48;

function normalizeTitle(raw: string): string {
  let title = raw.trim().replace(/^["'「『]+|["'」』]+$/g, "");
  title = title.replace(/\s+/g, " ");
  if (title.length > MAX_TITLE_LEN) {
    title = title.slice(0, MAX_TITLE_LEN).trim();
  }
  return title;
}

function parseTitleFromCompletion(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  try {
    const obj = JSON.parse(trimmed) as { title?: unknown };
    if (typeof obj.title === "string" && obj.title.trim()) {
      return normalizeTitle(obj.title);
    }
  } catch {
    /* plain text */
  }

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    try {
      const obj = JSON.parse(fenced[1].trim()) as { title?: unknown };
      if (typeof obj.title === "string" && obj.title.trim()) {
        return normalizeTitle(obj.title);
      }
    } catch {
      /* continue */
    }
  }

  const firstLine = trimmed.split(/\n/)[0]?.trim();
  if (firstLine) return normalizeTitle(firstLine);
  return null;
}

async function loadInputImageDataUri(
  env: Env,
  inputR2Key: string
): Promise<string> {
  const obj = await getFiles(env).get(inputR2Key);
  if (!obj) {
    throw new Error("入力画像が R2 に見つかりません");
  }
  const mime = obj.httpMetadata?.contentType ?? "image/png";
  const bytes = new Uint8Array(await obj.arrayBuffer());
  return toDataUri(mime, bytes);
}

/**
 * ジョブの入力画像を vision に渡し、タイトルを生成して D1 に保存する
 */
export async function generateMeshyJobTitle(
  env: Env,
  db: D1Database,
  row: MeshyJobRow
): Promise<{ title: string; chatLogId: string }> {
  if (!isRunaLlmAvailable(env)) {
    throw new Error(
      "RUNA_OPENAI_API_KEY または CLOUDFLARE_API_TOKEN が未設定のためタイトルを生成できません"
    );
  }

  const payload = parsePayload(row);
  const inputKey = payload.inputR2Key?.trim();
  if (!inputKey) {
    throw new Error("このジョブに入力画像（R2）が紐づいていません");
  }

  const imageDataUri = await loadInputImageDataUri(env, inputKey);

  const messages: ChatMessage[] = [
    {
      role: "system",
      content:
        "あなたは3Dモデル生成サービスの命名アシスタントです。画像の主題を表す短い日本語タイトルを1つだけ提案します。" +
        "固有名詞は避け、12文字前後を目安に、最大24文字程度。" +
        'JSON オブジェクト {"title":"..."} のみを返してください。',
    },
    {
      role: "user",
      content: "この画像から生成した3Dモデルに付ける表示名を考えてください。",
      images: [imageDataUri],
    },
  ];

  const completion = await runaChatCompletion(env, messages, [], {
    model: TITLE_MODEL,
  });

  const title = completion.content
    ? parseTitleFromCompletion(completion.content)
    : null;
  if (!title) {
    throw new Error("タイトルを解析できませんでした");
  }

  const chatLog = await ensureMeshyJobChatLog(db, row.id, row.user_id);
  await appendMeshyChatLogMessage(db, chatLog.id, row.user_id, {
    role: "system",
    content: `タイトル自動生成: ${title}`,
  });
  if (completion.content?.trim()) {
    await appendMeshyChatLogMessage(db, chatLog.id, row.user_id, {
      role: "assistant",
      content: completion.content.trim(),
    });
  }

  const ts = Math.floor(Date.now() / 1000);
  const outputR2Key =
    payload.outputR2Key?.trim() || row.output_r2_key?.trim() || undefined;

  await updateMeshyJob(db, row.id, {
    title,
    title_generated_at: ts,
    chat_log_id: chatLog.id,
    output_r2_key: outputR2Key ?? null,
    payload: { ...payload, outputR2Key },
  });

  return { title, chatLogId: chatLog.id };
}