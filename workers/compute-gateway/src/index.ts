/**
 * compute-gateway — Compute Agent WebSocket + 同期ジョブ dispatch
 */

import { ComputeHub } from "./compute-hub";

export { ComputeHub };

export interface GatewayEnv {
  DB: D1Database;
  COMPUTE_GATEWAY_SECRET?: string;
  COMPUTE_HUB: DurableObjectNamespace<ComputeHub>;
}

function getHubStub(env: GatewayEnv): DurableObjectStub<ComputeHub> {
  const id = env.COMPUTE_HUB.idFromName("global");
  return env.COMPUTE_HUB.get(id);
}

export default {
  async fetch(request: Request, env: GatewayEnv): Promise<Response> {
    const url = new URL(request.url);

    if (
      url.pathname === "/ws" ||
      url.pathname === "/internal/dispatch" ||
      url.pathname === "/internal/dispatch-batch" ||
      url.pathname === "/internal/capacity"
    ) {
      return getHubStub(env).fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};