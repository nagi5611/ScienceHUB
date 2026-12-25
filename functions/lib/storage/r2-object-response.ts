/** R2 オブジェクトを Agent 向けにストリーム返却（Pages のメモリ載せを避ける） */
export function r2ObjectStreamResponse(object: R2ObjectBody): Response {
  if (object.size === 0) {
    return new Response(null, {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const headers: Record<string, string> = {
    "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
    "Cache-Control": "private, no-store",
  };
  if (object.size > 0) {
    headers["Content-Length"] = String(object.size);
  }

  return new Response(object.body, { headers });
}