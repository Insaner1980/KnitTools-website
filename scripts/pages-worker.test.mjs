import assert from "node:assert/strict";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import worker from "../public/_worker.js";

test("gzip preserves the exact text, CSP and cache policy of Pages assets", async () => {
  const body = "Neulonta ja käsityöt ".repeat(128);
  for (const type of [
    "text/html; charset=utf-8",
    "text/css",
    "text/javascript",
    "application/javascript",
    "image/svg+xml",
  ]) {
    const request = new Request("https://knittoolsapp.com/", {
      headers: { "Accept-Encoding": "br, gzip" },
    });
    const original = new Response(body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "no-transform, public, max-age=0, must-revalidate",
        "Content-Length": String(Buffer.byteLength(body)),
        "Content-Security-Policy": "script-src 'self'",
        "Accept-Ranges": "bytes",
        Vary: "Accept-Encoding",
        ETag: '"version"',
      },
    });
    const result = await worker.fetch(request, {
      ASSETS: { fetch: () => original },
    });
    assert.equal(result.headers.get("content-encoding"), "gzip");
    for (const name of [
      "content-type",
      "cache-control",
      "content-security-policy",
      "vary",
    ])
      assert.equal(result.headers.get(name), original.headers.get(name));
    assert.equal(result.headers.get("etag"), 'W/"version"');
    assert.equal(result.headers.has("content-length"), false);
    assert.equal(result.headers.has("accept-ranges"), false);
    const compressed = Buffer.from(await result.arrayBuffer());
    assert.ok(compressed.length < Buffer.byteLength(body));
    assert.deepEqual(gunzipSync(compressed), Buffer.from(body));
  }
});

test("compression respects the browser, partial responses and existing encodings", async () => {
  for (const [encoding, type, status, extra] of [
    ["gzip;q=0, br", "text/html", 200],
    ["identity", "text/html", 200],
    ["gzip", "video/mp4", 200],
    ["gzip", "image/webp", 200],
    ["gzip", "text/css", 206],
    ["gzip", "text/html", 200, { "Content-Encoding": "br" }],
  ]) {
    const request = new Request("https://knittoolsapp.com/", {
      headers: { "Accept-Encoding": "br, gzip" },
    });
    request.cf = { clientAcceptEncoding: encoding };
    const original = new Response("original", {
      status,
      headers: { "Content-Type": type, ...extra },
    });
    assert.equal(
      await worker.fetch(request, {
        ASSETS: { fetch: () => original },
      }),
      original,
    );
  }
});

test("HTML 404 responses retain their body, status and security headers", async () => {
  const request = new Request("https://knittoolsapp.com/missing/");
  const original = new Response("<h1>Not found</h1>", {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "script-src 'self'",
      "X-Frame-Options": "DENY",
    },
  });
  const result = await worker.fetch(request, {
    ASSETS: {
      fetch(received) {
        assert.equal(received, request);
        return original;
      },
    },
  });
  assert.equal(result.status, 404);
  assert.equal(await result.text(), "<h1>Not found</h1>");
  assert.equal(result.headers.get("cache-control"), "no-store, no-transform");
  assert.equal(
    result.headers.get("content-security-policy"),
    "script-src 'self'",
  );
  assert.equal(result.headers.get("x-frame-options"), "DENY");
  assert.equal(original.headers.get("cache-control"), "no-store");
});

test("existing pages, assets, redirects and non-HTML errors pass through unchanged", async () => {
  for (const [status, type, cache] of [
    [200, "text/html", "no-transform, public, max-age=0, must-revalidate"],
    [200, "text/javascript", "public, max-age=31536000, immutable"],
    [301, "text/html", "public, max-age=0"],
    [404, "application/json", "no-store"],
  ]) {
    const response = new Response("body", {
      status,
      headers: { "Content-Type": type, "Cache-Control": cache },
    });
    assert.equal(
      await worker.fetch(new Request("https://knittoolsapp.com/path"), {
        ASSETS: { fetch: () => response },
      }),
      response,
    );
  }
});
