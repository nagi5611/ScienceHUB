/**
 * Compute Agent 接続ハブ（Durable Object）
 */

import { DurableObject } from "cloudflare:workers";
import { authenticateComputeNodeToken } from "../../../functions/lib/compute/nodes";
import { readBearerToken } from "../../../functions/lib/compute/tokens";

export interface ComputeHubEnv {
  DB: D1Database;
  COMPUTE_GATEWAY_SECRET?: string;
}

interface ConnectedNode {
  nodeId: string;
  capabilities: string[];
  cpuCores: number;
  inflight: number;
}

type NodeWsAttachment = {
  nodeId: string;
  capabilities: string[];
  cpuCores: number;
};

type JobPayload = {
  type: "image_convert";
  job_id: string;
  input_url: string;
  output_url: string;
  format: string;
  quality: number;
  max_edge: number;
  input_ext: string;
  source_filename?: string;
  requested_by_label?: string;
  requested_at?: string;
};

type PendingJob = {
  resolve: (ok: boolean, error?: string) => void;
  timeout: ReturnType<typeof setTimeout>;
};

type QueuedDispatch = {
  body: JobPayload;
  settle: (result: { ok: boolean; error?: string }) => void;
};

const DISPATCH_TIMEOUT_MS = 120_000;
const DISPATCH_BATCH_MAX_PARALLEL = 16;

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  if (items.length === 0) return [];
  const limit = Math.max(1, Math.min(concurrency, items.length));
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await fn(items[index]!, index);
    }
  }

  await Promise.all(Array.from({ length: limit }, () => worker()));
  return results;
}

function parseMessage(raw: string): Record<string, unknown> | null {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

export class ComputeHub extends DurableObject<ComputeHubEnv> {
  private nodeByWs = new Map<WebSocket, ConnectedNode>();
  private wsByNodeId = new Map<string, WebSocket>();
  private pendingJobs = new Map<string, PendingJob>();
  private dispatchQueue: QueuedDispatch[] = [];

  private checkInternalSecret(request: Request): boolean {
    const expected = this.env.COMPUTE_GATEWAY_SECRET?.trim();
    if (!expected) return false;
    return request.headers.get("X-Compute-Gateway-Secret") === expected;
  }

  private maxParallelForNode(node: ConnectedNode): number {
    return Math.max(1, Math.min(256, node.cpuCores || 1));
  }

  private pickRandomAvailableNode(
    capability: string
  ): { node: ConnectedNode; ws: WebSocket } | null {
    this.rehydrateWebSocketNodes();
    const candidates: Array<{ node: ConnectedNode; ws: WebSocket }> = [];
    for (const [ws, node] of this.nodeByWs.entries()) {
      if (!node.capabilities.includes(capability)) continue;
      if (node.inflight >= this.maxParallelForNode(node)) continue;
      candidates.push({ node, ws });
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)]!;
  }

  private countAvailableSlots(capability: string): number {
    this.rehydrateWebSocketNodes();
    let slots = 0;
    for (const node of this.nodeByWs.values()) {
      if (!node.capabilities.includes(capability)) continue;
      slots += Math.max(0, this.maxParallelForNode(node) - node.inflight);
    }
    return slots;
  }

  /** HTTP 復帰時に WebSocket attachment からノード表を再構築 */
  private rehydrateWebSocketNodes(): void {
    const getSockets = (
      this.ctx as { getWebSockets?: () => WebSocket[] }
    ).getWebSockets;
    if (typeof getSockets !== "function") {
      return;
    }
    for (const ws of getSockets.call(this.ctx)) {
      this.ensureNodeFromWebSocket(ws);
    }
  }

  private countOnlineNodes(capability?: string): number {
    this.rehydrateWebSocketNodes();
    let n = 0;
    for (const node of this.nodeByWs.values()) {
      if (capability && !node.capabilities.includes(capability)) continue;
      n += 1;
    }
    return n;
  }

  private findNodeByWs(ws: WebSocket): ConnectedNode | undefined {
    return this.nodeByWs.get(ws);
  }

  /** DO 休眠後に in-memory マップが消えた WebSocket を attachment から復元 */
  private ensureNodeFromWebSocket(ws: WebSocket): ConnectedNode | undefined {
    const existing = this.nodeByWs.get(ws);
    if (existing) return existing;

    let attachment: unknown;
    try {
      attachment = ws.deserializeAttachment();
    } catch {
      attachment = null;
    }
    if (!attachment || typeof attachment !== "object") {
      return undefined;
    }
    const meta = attachment as NodeWsAttachment;
    if (!meta.nodeId || typeof meta.nodeId !== "string") {
      return undefined;
    }

    this.attachNode(
      ws,
      {
        nodeId: meta.nodeId,
        capabilities: Array.isArray(meta.capabilities)
          ? meta.capabilities.filter((x): x is string => typeof x === "string")
          : ["image_convert"],
        cpuCores: Math.max(1, Number(meta.cpuCores) || 1),
      },
      { skipSerialize: true }
    );
    return this.nodeByWs.get(ws);
  }

  private attachNode(
    ws: WebSocket,
    meta: { nodeId: string; capabilities: string[]; cpuCores: number },
    options?: { skipSerialize?: boolean }
  ): void {
    const old = this.wsByNodeId.get(meta.nodeId);
    if (old && old !== ws) {
      try {
        old.close(4000, "replaced");
      } catch {
        /* ignore */
      }
      this.nodeByWs.delete(old);
    }
    const node: ConnectedNode = {
      nodeId: meta.nodeId,
      capabilities: meta.capabilities,
      cpuCores: meta.cpuCores,
      inflight: 0,
    };
    this.nodeByWs.set(ws, node);
    this.wsByNodeId.set(meta.nodeId, ws);
    if (!options?.skipSerialize) {
      try {
        ws.serializeAttachment({
          nodeId: meta.nodeId,
          capabilities: meta.capabilities,
          cpuCores: meta.cpuCores,
        } satisfies NodeWsAttachment);
      } catch {
        /* ignore */
      }
    }
    this.pumpDispatchQueue();
  }

  private detachNode(ws: WebSocket): void {
    const node = this.nodeByWs.get(ws);
    if (node) {
      this.wsByNodeId.delete(node.nodeId);
    }
    this.nodeByWs.delete(ws);
  }

  private async touchLastSeen(nodeId: string): Promise<void> {
    await this.env.DB.prepare("UPDATE compute_nodes SET last_seen_at = ? WHERE id = ?")
      .bind(Date.now(), nodeId)
      .run();
  }

  private handleJobDone(jobId: string, ok: boolean, error?: string): void {
    const pending = this.pendingJobs.get(jobId);
    if (!pending) return;
    clearTimeout(pending.timeout);
    this.pendingJobs.delete(jobId);
    pending.resolve(ok, error);
    this.pumpDispatchQueue();
  }

  private releaseNodeSlot(node: ConnectedNode, ws: WebSocket): void {
    node.inflight = Math.max(0, node.inflight - 1);
    this.nodeByWs.set(ws, node);
    this.pumpDispatchQueue();
  }

  private async dispatchJobOnReservedNode(
    body: JobPayload,
    picked: { node: ConnectedNode; ws: WebSocket }
  ): Promise<{ ok: boolean; error?: string }> {
    const jobId = body.job_id;
    const { node, ws } = picked;

    const done = await new Promise<{ ok: boolean; error?: string }>((resolve) => {
      const timeout = setTimeout(() => {
        this.pendingJobs.delete(jobId);
        resolve({ ok: false, error: "timeout" });
      }, DISPATCH_TIMEOUT_MS);

      this.pendingJobs.set(jobId, {
        resolve: (ok, error) => resolve({ ok, error }),
        timeout,
      });

      ws.send(
        JSON.stringify({
          type: "job_assign",
          job_id: jobId,
          input_url: body.input_url,
          output_url: body.output_url,
          format: body.format,
          quality: body.quality,
          max_edge: body.max_edge,
          input_ext: body.input_ext,
          source_filename: body.source_filename ?? "",
          requested_by_label: body.requested_by_label ?? "",
          requested_at: body.requested_at ?? "",
        })
      );
    });

    try {
      return await done;
    } finally {
      this.releaseNodeSlot(node, ws);
    }
  }

  private enqueueDispatch(body: JobPayload): Promise<{ ok: boolean; error?: string }> {
    return new Promise((settle) => {
      this.dispatchQueue.push({ body, settle });
      this.pumpDispatchQueue();
    });
  }

  /** ノードに空きコアがある限りキューからジョブを並列送出 */
  private pumpDispatchQueue(): void {
    while (this.dispatchQueue.length > 0) {
      const picked = this.pickRandomAvailableNode("image_convert");
      if (!picked) break;
      picked.node.inflight += 1;
      this.nodeByWs.set(picked.ws, picked.node);
      const item = this.dispatchQueue.shift()!;
      void this.runQueuedDispatchOnNode(item, picked);
    }
  }

  private async runQueuedDispatchOnNode(
    item: QueuedDispatch,
    picked: { node: ConnectedNode; ws: WebSocket }
  ): Promise<void> {
    try {
      const result = await this.dispatchJobOnReservedNode(item.body, picked);
      item.settle(result);
    } catch {
      item.settle({ ok: false, error: "dispatch failed" });
      this.releaseNodeSlot(picked.node, picked.ws);
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/internal/capacity" && request.method === "POST") {
      if (!this.checkInternalSecret(request)) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      let body: { capability?: string };
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: "invalid json" }, { status: 400 });
      }
      const capability = body.capability?.trim() || "image_convert";
      const online = this.countOnlineNodes(capability);
      const capabilityKey = capability || "image_convert";
      return Response.json({
        available: online > 0,
        online_nodes: online,
        queued: this.dispatchQueue.length,
        available_slots: this.countAvailableSlots(capabilityKey),
      });
    }

    if (url.pathname === "/internal/dispatch" && request.method === "POST") {
      if (!this.checkInternalSecret(request)) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      let body: JobPayload;
      try {
        body = await request.json<JobPayload>();
      } catch {
        return Response.json({ error: "invalid json" }, { status: 400 });
      }
      const jobId = body.job_id?.trim();
      if (!jobId || body.type !== "image_convert") {
        return Response.json({ error: "invalid job" }, { status: 400 });
      }

      if (this.countOnlineNodes("image_convert") === 0) {
        return Response.json({ error: "画像変換用サーバーがダウン" }, { status: 503 });
      }

      const done = await this.enqueueDispatch(body);

      if (!done.ok) {
        if (done.error === "timeout") {
          return Response.json({ error: "変換がタイムアウトしました" }, { status: 504 });
        }
        if (done.error === "down") {
          return Response.json({ error: "画像変換用サーバーがダウン" }, { status: 503 });
        }
        return Response.json(
          { error: done.error || "変換に失敗しました" },
          { status: 502 }
        );
      }
      return Response.json({ ok: true });
    }

    if (url.pathname === "/internal/dispatch-batch" && request.method === "POST") {
      if (!this.checkInternalSecret(request)) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      let body: { jobs?: JobPayload[]; parallel?: number };
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: "invalid json" }, { status: 400 });
      }
      const jobs = Array.isArray(body.jobs) ? body.jobs : [];
      if (jobs.length === 0 || jobs.length > 64) {
        return Response.json({ error: "invalid jobs" }, { status: 400 });
      }
      for (const job of jobs) {
        if (!job.job_id?.trim() || job.type !== "image_convert") {
          return Response.json({ error: "invalid job in batch" }, { status: 400 });
        }
      }

      if (this.countOnlineNodes("image_convert") === 0) {
        return Response.json({ error: "画像変換用サーバーがダウン" }, { status: 503 });
      }

      const parallel = Math.max(
        1,
        Math.min(DISPATCH_BATCH_MAX_PARALLEL, Number(body.parallel) || DISPATCH_BATCH_MAX_PARALLEL)
      );

      const outcomes = await mapPool(jobs, parallel, async (job) => {
        const done = await this.enqueueDispatch(job);
        return {
          job_id: job.job_id,
          ok: done.ok,
          error: done.error,
        };
      });

      const failed = outcomes.filter((o) => !o.ok);
      if (failed.length === outcomes.length) {
        const first = failed[0];
        return Response.json(
          { error: first?.error || "変換に失敗しました", results: outcomes },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        results: outcomes,
        failed: failed.length,
      });
    }

    if (url.pathname === "/ws") {
      if (request.headers.get("Upgrade") !== "websocket") {
        return new Response("Expected WebSocket", { status: 426 });
      }

      const token = readBearerToken(request);
      if (!token) {
        return new Response("unauthorized", { status: 401 });
      }
      const row = await authenticateComputeNodeToken(this.env.DB, token);
      if (!row) {
        return new Response("unauthorized", { status: 401 });
      }

      let capabilities: string[] = ["image_convert"];
      try {
        const parsed = JSON.parse(row.capabilities) as unknown;
        if (Array.isArray(parsed)) {
          capabilities = parsed.filter((x): x is string => typeof x === "string");
        }
      } catch {
        /* default */
      }

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      this.attachNode(server, {
        nodeId: row.id,
        capabilities,
        cpuCores: Math.max(1, row.cpu_cores ?? 1),
      });
      void this.touchLastSeen(row.id);

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response("Not found", { status: 404 });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const text = typeof message === "string" ? message : new TextDecoder().decode(message);
    const data = parseMessage(text);
    if (!data || typeof data.type !== "string") return;

    let node = this.ensureNodeFromWebSocket(ws);
    if (!node) {
      try {
        ws.close(1011, "reconnect");
      } catch {
        /* ignore */
      }
      return;
    }

    if (data.type === "heartbeat") {
      await this.touchLastSeen(node.nodeId);
      ws.send(JSON.stringify({ type: "heartbeat_ack" }));
      return;
    }

    if (data.type === "job_done") {
      const jobId = typeof data.job_id === "string" ? data.job_id.trim() : "";
      const ok = data.ok === true;
      const error = typeof data.error === "string" ? data.error : undefined;
      if (jobId) {
        this.handleJobDone(jobId, ok, error);
      }
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    this.ensureNodeFromWebSocket(ws);
    this.detachNode(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.ensureNodeFromWebSocket(ws);
    this.detachNode(ws);
  }
}