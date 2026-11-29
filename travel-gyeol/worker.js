const ALLOWED_ORIGIN = "https://bjkim4-cpu.github.io";
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=120" };

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const headers = { ...JSON_HEADERS, ...cors(origin) };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "GET") return Response.json({ error: "Method not allowed" }, { status: 405, headers });
    if (url.pathname === "/") return Response.json({
      service: "Travel Gyeol Kakao Local proxy",
      configured: Boolean(env.KAKAO_REST_API_KEY),
      endpoint: "/api/places?query=부산 관광명소&x=129.0756&y=35.1796&radius=18000"
    }, { headers });
    if (url.pathname !== "/api/places") return Response.json({ error: "Not found" }, { status: 404, headers });
    if (!env.KAKAO_REST_API_KEY) return Response.json({ error: "KAKAO_REST_API_KEY secret is not configured." }, { status: 503, headers });
    const query = (url.searchParams.get("query") || "").trim();
    if (!query || query.length > 100) return Response.json({ error: "query is required (max 100 chars)." }, { status: 400, headers });
    const x = Number(url.searchParams.get("x"));
    const y = Number(url.searchParams.get("y"));
    const radius = Math.min(20000, Math.max(500, Number(url.searchParams.get("radius") || 18000)));
    const page = Math.min(3, Math.max(1, Number(url.searchParams.get("page") || 1)));
    const category = url.searchParams.get("category") || "";
    if (category && !["AT4", "FD6", "CE7"].includes(category)) return Response.json({ error: "Unsupported category." }, { status: 400, headers });
    const api = new URL("https://dapi.kakao.com/v2/local/search/keyword.json");
    api.searchParams.set("query", query);
    api.searchParams.set("size", "15");
    api.searchParams.set("page", String(page));
    if (category) api.searchParams.set("category_group_code", category);
    if (Number.isFinite(x) && Number.isFinite(y) && x >= 124 && x <= 132 && y >= 33 && y <= 39) {
      api.searchParams.set("x", String(x));
      api.searchParams.set("y", String(y));
      api.searchParams.set("radius", String(radius));
      api.searchParams.set("sort", "distance");
    }
    try {
      const upstream = await fetch(api, {
        headers: { "Authorization": "KakaoAK " + env.KAKAO_REST_API_KEY },
        cf: { cacheTtl: 120, cacheEverything: true }
      });
      const body = await upstream.text();
      return new Response(body, { status: upstream.status, headers });
    } catch {
      return Response.json({ error: "Kakao Local API request failed." }, { status: 502, headers });
    }
  }
};