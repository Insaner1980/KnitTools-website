import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

import {
  buildLiveRouteSet,
  parseRobotsTxt,
  parseSitemapXml,
  routeFromUrl,
  runLiveAudit,
} from "./live-seo-audit.mjs";

test("parseSitemapXml separates sitemap indexes from page URL sets", () => {
  assert.deepEqual(
    parseSitemapXml(`<?xml version="1.0"?>
      <sitemapindex>
        <sitemap><loc>https://knittoolsapp.com/sitemap-0.xml</loc></sitemap>
      </sitemapindex>`),
    {
      type: "index",
      urls: ["https://knittoolsapp.com/sitemap-0.xml"],
    },
  );

  assert.deepEqual(
    parseSitemapXml(`<?xml version="1.0"?>
      <urlset>
        <url><loc>https://knittoolsapp.com/</loc></url>
        <url><loc>https://knittoolsapp.com/da/artikler/</loc></url>
      </urlset>`),
    {
      type: "urlset",
      urls: [
        "https://knittoolsapp.com/",
        "https://knittoolsapp.com/da/artikler/",
      ],
    },
  );
});

test("routeFromUrl preserves trailing slash route identity", () => {
  assert.equal(routeFromUrl("https://knittoolsapp.com/"), "/");
  assert.equal(
    routeFromUrl("https://knittoolsapp.com/da/artikler"),
    "/da/artikler/",
  );
  assert.equal(
    routeFromUrl("https://knittoolsapp.com/images/og-image.png"),
    "/images/og-image.png",
  );
});

test("parseRobotsTxt detects sitemap references and global disallow", () => {
  assert.deepEqual(
    parseRobotsTxt(`User-agent: *
Allow: /
Sitemap: https://knittoolsapp.com/sitemap-index.xml`),
    {
      disallowsAll: false,
      sitemapUrls: ["https://knittoolsapp.com/sitemap-index.xml"],
    },
  );

  assert.equal(parseRobotsTxt("User-agent: *\nDisallow: /").disallowsAll, true);
  assert.equal(
    parseRobotsTxt("User-agent: *\nUser-agent: OtherBot\nDisallow: /")
      .disallowsAll,
    true,
  );
  assert.equal(
    parseRobotsTxt("User-agent: *\nDisallow: /\nAllow: /").disallowsAll,
    false,
  );
  assert.equal(
    parseRobotsTxt("User-agent: *\nAllow: /\nUser-agent: OtherBot\nDisallow: /")
      .disallowsAll,
    false,
  );
});

test("the live audit rejects invalid concurrency before making any requests", async (context) => {
  const fetch = context.mock.method(globalThis, "fetch", () => {
    throw new Error("Unexpected network request");
  });
  for (const concurrency of [0, -1, Infinity, NaN, 1.5, "1"]) {
    await assert.rejects(runLiveAudit({ concurrency }), /positive integer/);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const script = fileURLToPath(
    new URL("./live-seo-audit.mjs", import.meta.url),
  );
  const cli = spawnSync(process.execPath, [script, "--concurrency", "1.5"], {
    encoding: "utf8",
  });
  assert.equal(cli.status, 1);
  assert.match(cli.stderr, /Concurrency must be a positive integer/);
});

test("buildLiveRouteSet allows Cloudflare email-protection infrastructure URLs", () => {
  const routes = buildLiveRouteSet(["https://knittoolsapp.com/about/"]);

  assert.equal(routes.has("/about/"), true);
  assert.equal(routes.has("/cdn-cgi/l/email-protection/"), true);
});
