// The deployed Worker: OpenNext's handler (the build writes ../.open-next/worker.js), behind an
// edge HTML cache. No cron triggers — marketing has none.
//
// Why the edge cache: a prerendered page served by OpenNext still costs a KV read plus a pass
// through the Next server (~400–500 ms TTFB). Prerendered HTML is the same for every visitor, so
// the colo's Cache API can answer it in a few ms. Only responses Next itself marked as prerendered
// (x-nextjs-prerender) and that set no cookie are stored, so nothing per-user is ever cached.
// The cache key carries the Worker version id: every deploy starts from an empty cache.
import handler from "../.open-next/worker.js"

export { BucketCachePurge, DOQueueHandler, DOShardedTagCache } from "../.open-next/worker.js"

const FRESH_SECONDS = 300 // serve from the edge without asking Next
const KEEP_SECONDS = 86400 // after FRESH, serve stale and refresh in the background
const STORED_AT = "x-edge-stored-at"

function isCacheableRequest(request) {
  if (request.method !== "GET") return false
  const url = new URL(request.url)
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_next/")) return false
  // RSC payloads (client navigations, prefetches) and server actions vary by router state.
  if (url.searchParams.has("_rsc")) return false
  const h = request.headers
  if (h.has("rsc") || h.has("next-action") || h.has("next-router-prefetch")) return false
  if (h.has("authorization")) return false
  return true
}

function isCacheableResponse(response) {
  if (response.status !== 200) return false
  if (response.headers.has("set-cookie")) return false
  if (!response.headers.has("x-nextjs-prerender")) return false
  return (response.headers.get("content-type") || "").includes("text/html")
}

function cacheKey(request, env) {
  const url = new URL(request.url)
  const version = env.CF_VERSION?.id || "dev"
  return new Request(`https://edge-cache.internal/${version}/${url.host}${url.pathname}${url.search}`)
}

async function store(cache, key, response) {
  const headers = new Headers(response.headers)
  headers.set("cache-control", `public, max-age=${KEEP_SECONDS}`)
  headers.set(STORED_AT, String(Date.now()))
  await cache.put(key, new Response(response.body, { status: response.status, headers }))
}

function toClient(response, state) {
  const headers = new Headers(response.headers)
  headers.delete(STORED_AT)
  // Browsers revalidate HTML every visit; the edge answers that revalidation quickly.
  headers.set("cache-control", "public, max-age=0, must-revalidate")
  headers.set("x-edge-cache", state)
  return new Response(response.body, { status: response.status, headers })
}

async function originAndStore(request, env, ctx, cache, key) {
  const response = await handler.fetch(request, env, ctx)
  if (isCacheableResponse(response)) ctx.waitUntil(store(cache, key, response.clone()))
  return response
}

export default {
  async fetch(request, env, ctx) {
    if (!isCacheableRequest(request)) return handler.fetch(request, env, ctx)

    const cache = caches.default
    const key = cacheKey(request, env)
    const hit = await cache.match(key)

    if (hit) {
      const age = (Date.now() - Number(hit.headers.get(STORED_AT) || 0)) / 1000
      if (age < FRESH_SECONDS) return toClient(hit, "HIT")
      // Stale: answer now, refresh behind the response.
      ctx.waitUntil(originAndStore(request.clone(), env, ctx, cache, key).catch(() => {}))
      return toClient(hit, "STALE")
    }

    const response = await originAndStore(request, env, ctx, cache, key)
    if (!isCacheableResponse(response)) return response
    return toClient(response, "MISS")
  },
}
