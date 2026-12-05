const api = "https://api.openverse.org/v1/images/";

function httpsUrl(value: unknown) {
  if (typeof value !== "string") return "";
  try { return new URL(value).protocol === "https:" ? value : ""; }
  catch { return ""; }
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get("q")?.trim() || "";
  const id = params.get("image");

  try {
    if (id) {
      if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)) {
        return Response.json({ error: "圖片識別碼無效。" }, { status: 400 });
      }
      const upstream = await fetch(api + id + "/thumb/", { signal: AbortSignal.timeout(12000) });
      const type = upstream.headers.get("content-type")?.split(";")[0] || "";
      if (upstream.ok && ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(type)) {
        return new Response(upstream.body, { headers: { "content-type": type, "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff" } });
      }
      return Response.json({ error: "這張圖片目前無法載入。" }, { status: 502 });
    }

    if (!query || query.length > 100) {
      return Response.json({ error: "請輸入 1 到 100 個字元的關鍵字。" }, { status: 400 });
    }
    const url = new URL(api);
    url.search = new URLSearchParams({ q: query, page_size: "16", mature: "false", license: "cc0,pdm,by,by-sa" }).toString();
    const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Openverse unavailable");
    const data = await response.json() as { results: Record<string, unknown>[] };
    const results = data.results.map(item => ({
      id: item.id,
      title: typeof item.title === "string" ? item.title : "",
      creator: typeof item.creator === "string" ? item.creator : "",
      source: httpsUrl(item.foreign_landing_url),
      license: typeof item.license === "string" ? item.license : "",
      version: typeof item.license_version === "string" ? item.license_version : "",
      licenseUrl: httpsUrl(item.license_url),
      thumbnail: httpsUrl(item.thumbnail),
    })).filter(item => item.source && item.licenseUrl && item.thumbnail);
    return Response.json({ results });
  } catch {
    return Response.json({ error: "暫時連不上 Openverse，請稍後再試。" }, { status: 502 });
  }
}
