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

type JobPayload = {
  type: "image_convert";
  job_id: string;
  input_url: string;
  output_url: string;
  format: string;
  quality: number;
  max_edge: number;
  input_ext: string;
};

type PendingJob = {
  resolve: (ok: boolean, error?: string) => void;
  timeout: ReturnType<typeof setTimeout>;
};

const DISPATCH_TIMEOUT_MS = 120_000;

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

  private checkInternalSecret(request: Request): boolean {
    const expected = this.env.COMPUTE_GATEWAY_SECRET?.trim();
    if (!expected) return false;
    return request.headers.get("X-Compute-Gateway-Secret") === expected;
  }

  private pickRandomNode(capability: string): ConnectedNode | null {
    const candidates: ConnectedNode[] = [];
    for (const node of this.nodeByWs.values()) {
      if (node.inflight > 0) continue;
      if (!node.capabilities.includes(capability)) continue;
      candidates.push(node);
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)]!;
  }

  private countOnlineNodes(capability?: string): number {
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

  private attachNode(
    ws: WebSocket,
    meta: { nodeId: string; capabilities: string[]; cpuCores: number }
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
      const withCapacity = this.pickRandomNode(capability) != null;
      return Response.json({
        available: withCapacity,
        online_nodes: online,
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

      const node = this.pickRandomNode("image_convert");
      if (!node) {
        return Response.json({ error: "画像変換用サーバーがダウン" }, { status: 503 });
      }
      const ws = this.wsByNodeId.get(node.nodeId);
      if (!ws) {
        return Response.json({ error: "画像変換用サーバーがダウン" }, { status: 503 });
      }

      node.inflight += 1;
      this.nodeByWs.set(ws, node);

      const done = await new Promise<{ ok: boolean; error?: string }>((resolve) => {
        const timeout = setTimeout(() => {
          this.pendingJobs.delete(jobId);
          node.inflight = Math.max(0, node.inflight - 1);
          this.nodeByWs.set(ws, node);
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
          })
        );
      });

      node.inflight = Math.max(0, node.inflight - 1);
      this.nodeByWs.set(ws, node);

      if (!done.ok) {
        if (done.error === "timeout") {
          return Response.json({ error: "変換がタイムアウトしました" }, { status: 504 });
        }
        return Response.json(
          { error: done.error || "変換に失敗しました" },
          { status: 502 }
        );
      }
      return Response.json({ ok: true });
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

    const node = this.findNodeByWs(ws);
    if (!node) return;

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
    this.detachNode(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.detachNode(ws);
  }
}