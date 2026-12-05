const json = (data, status = 200) => new Response(JSON.stringify(data, null, 2), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/api/health") {
      return json({ status: "ok", application: "aplikasi-administrasi-desa", environment: "bootstrap", timestamp: new Date().toISOString() });
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    return new Response("Aplikasi Administrasi Desa — fondasi serverless sedang disiapkan.", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  }
};
