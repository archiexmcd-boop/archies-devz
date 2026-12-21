// Optional Cloudflare Pages Function. Bind a KV namespace named VIEWS.
export async function onRequest({ request, env }) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (!env.VIEWS) {
    return new Response(JSON.stringify({ views: null, error: "Counter is not configured" }), { status: 200, headers });
  }
  let count = Number.parseInt(await env.VIEWS.get("count") || "0", 10);
  if (!Number.isFinite(count) || count < 0) count = 0;
  if (request.method === "POST") {
    count += 1;
    await env.VIEWS.put("count", String(count));
  }
  return new Response(JSON.stringify({ views: count }), { status: 200, headers });
}
