/**
 * 旧 /api/meshy/* （非公開・互換なし）
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";

const notFound = (): Response => jsonError("Not found", 404);

export const onRequestGet: PagesFunction<Env> = async () => notFound();
export const onRequestPost: PagesFunction<Env> = async () => notFound();
export const onRequestPatch: PagesFunction<Env> = async () => notFound();
export const onRequestDelete: PagesFunction<Env> = async () => notFound();