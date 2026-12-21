/**
 * ディレクトリ一覧 CSV マニフェスト（R2 キャッシュ）
 */

import { getFiles } from "../r2";
import type { Env } from "../types";
import { classifyStorageMedia } from "./media-kind";
import {
	buildLogicalPath,
	fileMetaKey,
	toR2Key,
	type ParsedStoragePath,
	type StorageRootType,
} from "./keys";
import { getFileMeta, getFolderMeta } from "./meta";
import {
	listDirectory,
	listDirectoryEntries,
	type StorageListItem,
} from "./list";

const MANIFEST_R2_PREFIX = "_sciencehub/dir-manifests/";

export interface DirectoryManifestTarget {
	rootType: StorageRootType;
	rootKey: string;
	/** ルート直下は空文字 */
	relativeDir: string;
}

async function sha256Hex(input: string): Promise<string> {
	const data = new TextEncoder().encode(input);
	const digest = await crypto.subtle.digest("SHA-256", data);
	return [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");
}

function manifestIdentity(target: DirectoryManifestTarget): string {
	const dir = target.relativeDir.replace(/^\/+|\/+$/g, "");
	return `${target.rootType}/${target.rootKey}/${dir}`;
}

/** R2 上のマニフェスト CSV キー */
export async function directoryManifestR2Key(
	target: DirectoryManifestTarget
): Promise<string> {
	const hash = await sha256Hex(await manifestIdentity(target));
	return `${MANIFEST_R2_PREFIX}${hash}.csv`;
}

const CSV_HEADERS = [
	"name",
	"type",
	"mediaKind",
	"sizeBytes",
	"updatedAt",
	"createdAt",
	"createdBy",
	"updatedBy",
] as const;

function escapeCsvField(value: string): string {
	if (!/[",\n\r]/.test(value)) return value;
	return `"${value.replace(/"/g, '""')}"`;
}

function rowToCsv(item: StorageListItem): string {
	const mediaKind =
		item.type === "file" ? classifyStorageMedia(item.name) ?? "" : "";
	const cells = [
		item.name,
		item.type,
		mediaKind,
		item.sizeBytes == null ? "" : String(item.sizeBytes),
		item.updatedAt == null ? "" : String(item.updatedAt),
		item.createdAt == null ? "" : String(item.createdAt),
		item.createdBy ?? "",
		item.updatedBy ?? "",
	];
	return cells.map((c) => escapeCsvField(c)).join(",");
}

/** 一覧から CSV 本文を組み立て */
export function buildDirectoryManifestCsv(items: StorageListItem[]): string {
	const lines = [CSV_HEADERS.join(",")];
	for (const item of items) {
		lines.push(rowToCsv(item));
	}
	return lines.join("\n");
}

function parseCsvLine(line: string): string[] {
	const out: string[] = [];
	let cur = "";
	let inQuotes = false;
	for (let i = 0; i < line.length; i += 1) {
		const ch = line[i];
		if (inQuotes) {
			if (ch === '"' && line[i + 1] === '"') {
				cur += '"';
				i += 1;
			} else if (ch === '"') {
				inQuotes = false;
			} else {
				cur += ch;
			}
		} else if (ch === '"') {
			inQuotes = true;
		} else if (ch === ",") {
			out.push(cur);
			cur = "";
		} else {
			cur += ch;
		}
	}
	out.push(cur);
	return out;
}

function parseNullableInt(value: string): number | null {
	if (!value) return null;
	const n = Number.parseInt(value, 10);
	return Number.isFinite(n) ? n : null;
}

/** CSV を一覧項目に復元 */
export function parseDirectoryManifestCsv(
	csv: string,
	target: DirectoryManifestTarget
): StorageListItem[] {
	const trimmed = csv.replace(/^\uFEFF/, "").trim();
	if (!trimmed) return [];
	const lines = trimmed.split("\n").filter((l) => l.length > 0);
	if (lines.length < 2) return [];

	const header = parseCsvLine(lines[0]);
	const index = new Map(header.map((h, i) => [h, i]));
	const col = (row: string[], name: string): string => {
		const idx = index.get(name);
		return idx === undefined ? "" : (row[idx] ?? "");
	};

	const items: StorageListItem[] = [];
	for (let i = 1; i < lines.length; i += 1) {
		const row = parseCsvLine(lines[i]);
		const name = col(row, "name");
		if (!name) continue;
		const type = col(row, "type") === "folder" ? "folder" : "file";
		const relativePath = target.relativeDir ? `${target.relativeDir}/${name}` : name;
		items.push({
			name,
			path: buildLogicalPath(target.rootType, target.rootKey, relativePath),
			type,
			sizeBytes: parseNullableInt(col(row, "sizeBytes")),
			updatedAt: parseNullableInt(col(row, "updatedAt")),
			createdAt: parseNullableInt(col(row, "createdAt")),
			createdBy: col(row, "createdBy") || null,
			updatedBy: col(row, "updatedBy") || null,
		});
	}
	return items;
}

/** R2 からマニフェスト CSV を読み込み（無ければ null） */
export async function readDirectoryManifestCsv(
	env: Env,
	target: DirectoryManifestTarget
): Promise<string | null> {
	const bucket = getFiles(env);
	const key = await directoryManifestR2Key(target);
	const obj = await bucket.get(key);
	if (!obj) return null;
	return obj.text();
}

/** マニフェストが存在するか */
export async function directoryManifestExists(
	env: Env,
	target: DirectoryManifestTarget
): Promise<boolean> {
	const bucket = getFiles(env);
	const key = await directoryManifestR2Key(target);
	return (await bucket.head(key)) !== null;
}

/** アップロード完了済みファイル（本体 R2 + .meta あり）か */
export async function isCompletedStorageFile(
	env: Env,
	rootType: StorageRootType,
	rootKey: string,
	relativeFilePath: string
): Promise<boolean> {
	const bucket = getFiles(env);
	const r2Key = toR2Key(rootType, rootKey, relativeFilePath);
	const main = await bucket.head(r2Key);
	if (!main) return false;
	const meta = await bucket.head(
		fileMetaKey(rootType, rootKey, relativeFilePath)
	);
	return meta !== null;
}

function relativePathInDirectory(
	target: DirectoryManifestTarget,
	itemName: string
): string {
	return target.relativeDir ? `${target.relativeDir}/${itemName}` : itemName;
}

function itemExistsOnStorage(
	env: Env,
	target: DirectoryManifestTarget,
	item: StorageListItem
): Promise<boolean> {
	const relativePath = relativePathInDirectory(target, item.name);
	if (item.type === "folder") {
		return getFolderMeta(env, target.rootType, target.rootKey, relativePath).then(
			(m) => m != null
		);
	}
	return isCompletedStorageFile(
		env,
		target.rootType,
		target.rootKey,
		relativePath
	);
}

/** マニフェスト CSV から実体のない行を除き、必要なら CSV を上書き */
export async function pruneDirectoryManifestCsv(
	env: Env,
	target: DirectoryManifestTarget,
	items: StorageListItem[]
): Promise<StorageListItem[]> {
	const checks = await Promise.all(
		items.map(async (item) => ({
			item,
			ok: await itemExistsOnStorage(env, target, item),
		}))
	);
	const valid = checks.filter((c) => c.ok).map((c) => c.item);
	if (valid.length === items.length) {
		return valid;
	}
	const bucket = getFiles(env);
	const key = await directoryManifestR2Key(target);
	await bucket.put(key, buildDirectoryManifestCsv(valid), {
		httpMetadata: { contentType: "text/csv; charset=utf-8" },
	});
	return valid;
}

/** アップロード完了後、そのファイル1件だけマニフェスト CSV に反映 */
export async function addCompletedFileToDirectoryManifest(
	env: Env,
	rootType: StorageRootType,
	rootKey: string,
	relativeDir: string,
	relativeFilePath: string
): Promise<void> {
	const target: DirectoryManifestTarget = {
		rootType,
		rootKey,
		relativeDir: relativeDir.replace(/^\/+|\/+$/g, ""),
	};
	const meta = await getFileMeta(env, rootType, rootKey, relativeFilePath);
	if (!meta) return;

	const name = relativeFilePath.split("/").pop()?.trim();
	if (!name) return;

	const item: StorageListItem = {
		name,
		path: buildLogicalPath(rootType, rootKey, relativeFilePath),
		type: "file",
		sizeBytes: meta.sizeBytes,
		createdAt: meta.createdAt,
		createdBy: meta.createdBy,
		updatedAt: meta.updatedAt,
		updatedBy: meta.updatedBy,
	};

	const existing = await readDirectoryManifestCsv(env, target);
	let items = existing ? parseDirectoryManifestCsv(existing, target) : [];
	items = items.filter((row) => !(row.type === "file" && row.name === name));
	items.push(item);
	items.sort((a, b) => {
		if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
		return a.name.localeCompare(b.name, "ja");
	});

	const bucket = getFiles(env);
	const key = await directoryManifestR2Key(target);
	await bucket.put(key, buildDirectoryManifestCsv(items), {
		httpMetadata: { contentType: "text/csv; charset=utf-8" },
	});
}

/** R2 一覧からマニフェストを再生成して保存 */
export async function regenerateDirectoryManifest(
	env: Env,
	target: DirectoryManifestTarget
): Promise<StorageListItem[]> {
	const result = await listDirectory(
		env,
		target.rootType,
		target.rootKey,
		target.relativeDir.replace(/^\/+|\/+$/g, ""),
		{}
	);
	const csv = buildDirectoryManifestCsv(result.items);
	const bucket = getFiles(env);
	const key = await directoryManifestR2Key(target);
	await bucket.put(key, csv, {
		httpMetadata: { contentType: "text/csv; charset=utf-8" },
	});
	return result.items;
}

/** マニフェストを取得（無ければ R2 探索で生成） */
export async function getDirectoryManifestItems(
	env: Env,
	target: DirectoryManifestTarget
): Promise<{ items: StorageListItem[]; path: string; generated: boolean }> {
	const logicalPath = buildLogicalPath(
		target.rootType,
		target.rootKey,
		target.relativeDir.replace(/^\/+|\/+$/g, "")
	);

	const existing = await readDirectoryManifestCsv(env, target);
	if (existing) {
		const parsed = parseDirectoryManifestCsv(existing, target);
		const items = await pruneDirectoryManifestCsv(env, target, parsed);
		return {
			items,
			path: logicalPath,
			generated: false,
		};
	}

	const items = await regenerateDirectoryManifest(env, target);
	return { items, path: logicalPath, generated: true };
}

export function parentDirectoryFromRelative(relativePath: string): string {
	const parts = relativePath.split("/").filter(Boolean);
	parts.pop();
	return parts.join("/");
}

export function manifestTargetForParentOf(parsed: ParsedStoragePath): DirectoryManifestTarget {
	if (parsed.relativePath) {
		return {
			rootType: parsed.rootType,
			rootKey: parsed.rootKey,
			relativeDir: parentDirectoryFromRelative(parsed.relativePath),
		};
	}
	return {
		rootType: parsed.rootType,
		rootKey: parsed.rootKey,
		relativeDir: "",
	};
}

/** 変更後に親ディレクトリのマニフェストを再生成 */
export async function refreshDirectoryManifestAfterMutation(
	env: Env,
	parsed: ParsedStoragePath
): Promise<void> {
	const target = manifestTargetForParentOf(parsed);
	try {
		await regenerateDirectoryManifest(env, target);
	} catch (error) {
		console.error("dir-manifest refresh failed:", error);
	}
}

/** 追加の親（移動先など） */
export async function refreshDirectoryManifestForDir(
	env: Env,
	rootType: StorageRootType,
	rootKey: string,
	relativeDir: string
): Promise<void> {
	try {
		await regenerateDirectoryManifest(env, {
			rootType,
			rootKey,
			relativeDir: relativeDir.replace(/^\/+|\/+$/g, ""),
		});
	} catch (error) {
		console.error("dir-manifest refresh failed:", error);
	}
}

/** ルート配下の全ディレクトリ相対パス（BFS） */
export async function listAllDirectoryRelativePaths(
	env: Env,
	rootType: StorageRootType,
	rootKey: string
): Promise<string[]> {
	const dirs = new Set<string>([""]);
	const pending = [""];

	while (pending.length > 0) {
		const dir = pending.shift()!;
		const entries = await listDirectoryEntries(env, rootType, rootKey, dir);
		for (const entry of entries) {
			if (entry.type !== "folder") continue;
			if (!dirs.has(entry.relativePath)) {
				dirs.add(entry.relativePath);
				pending.push(entry.relativePath);
			}
		}
	}

	return [...dirs];
}