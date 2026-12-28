// Cloudflare may normalize Accept-Encoding before the request reaches Pages.
function acceptsGzip(request) {
  const encodings =
    request.cf?.clientAcceptEncoding ?? request.headers.get("Accept-Encoding");
  return encodings?.split(",").some((entry) => {
    const [encoding, weight] = entry
      .trim()
      .toLowerCase()
      .split(/\s*;\s*q=/);
    return encoding === "gzip" && (weight === undefined || Number(weight) > 0);
  });
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const type = response.headers.get("content-type")?.split(";")[0];
    // Keep no-transform for CSP. Compress only complete, unencoded text assets.
    if (
      request.method === "GET" &&
      response.status === 200 &&
      response.body &&
      !request.headers.has("Range") &&
      !response.headers.has("Content-Encoding") &&
      [
        "text/html",
        "text/css",
        "text/javascript",
        "application/javascript",
        "image/svg+xml",
      ].includes(type) &&
      acceptsGzip(request)
    ) {
      const headers = new Headers(response.headers);
      headers.set("Content-Encoding", "gzip");
      headers.delete("Content-Length");
      headers.delete("Accept-Ranges");
      const etag = headers.get("ETag");
      if (etag?.startsWith('"')) headers.set("ETag", `W/${etag}`);
      return new Response(
        response.body.pipeThrough(new CompressionStream("gzip")),
        {
          headers,
          encodeBody: "manual",
        },
      );
    }

    if (response.status !== 404 || type !== "text/html") return response;

    // Pages replaces _headers Cache-Control with no-store for missing pages.
    const result = new Response(response.body, response);
    result.headers.append("Cache-Control", "no-transform");
    return result;
  },
};
