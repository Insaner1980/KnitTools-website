import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { SITE_URL } from "../src/i18n/config.ts";
import { routes } from "../src/i18n/routes.ts";

import {
  buildReleaseGate,
  buildReleaseGateMarkdown,
} from "./seo-release-gate.mjs";

test("buildReleaseGate passes when local SEO and URL parity are clean while live warnings are deploy-pending", () => {
  const result = buildReleaseGate({
    liveSeo: {
      issues: [
        {
          code: "missing-og-image-alt",
          route: "/",
          severity: "warning",
          message: "Missing ogImageAlt.",
        },
      ],
      summary: { errors: 0, pagesScanned: 410, warnings: 1 },
    },
    localSeo: {
      issues: [],
      summary: { errors: 0, pagesScanned: 411, warnings: 0 },
    },
    urlParity: {
      addedLocally: [],
      errors: 0,
      liveCount: 410,
      localCount: 410,
      removedFromLocal: [],
      shared: 410,
      warnings: 0,
    },
  });

  assert.equal(result.status, "pass");
  assert.equal(result.readyForBatchDeploy, true);
  assert.equal(result.blockers.length, 0);
  assert.equal(result.deployPendingLiveIssues.length, 1);
  assert.equal(result.stillBrokenLocally.length, 0);
});

test("buildReleaseGate blocks local SEO regressions and URL identity changes", () => {
  const result = buildReleaseGate({
    liveSeo: {
      issues: [
        {
          code: "missing-canonical",
          route: "/tools/test/",
          severity: "error",
          message: "Missing canonical link.",
        },
      ],
      summary: { errors: 1, pagesScanned: 410, warnings: 0 },
    },
    localSeo: {
      issues: [
        {
          code: "missing-canonical",
          route: "/tools/test/",
          severity: "error",
          message: "Missing canonical link.",
        },
      ],
      summary: { errors: 1, pagesScanned: 411, warnings: 0 },
    },
    urlParity: {
      addedLocally: ["https://knittoolsapp.com/new/"],
      errors: 1,
      liveCount: 410,
      localCount: 410,
      removedFromLocal: ["https://knittoolsapp.com/old/"],
      sharedCount: 409,
      warnings: 1,
    },
  });

  assert.equal(result.status, "block");
  assert.equal(result.readyForBatchDeploy, false);
  assert.deepEqual(
    result.blockers.map((blocker) => blocker.code),
    [
      "local-seo-errors",
      "live-seo-errors",
      "live-issue-still-local",
      "url-parity-removals",
      "url-parity-additions",
    ],
  );
  assert.equal(result.stillBrokenLocally.length, 1);
});

test("buildReleaseGateMarkdown summarizes pass state and pending live warnings", () => {
  const result = buildReleaseGate({
    liveSeo: {
      issues: [
        {
          code: "missing-twitter-image-alt",
          route: "/about/",
          severity: "warning",
          message: "Missing twitterImageAlt.",
        },
      ],
      summary: { errors: 0, pagesScanned: 410, warnings: 1 },
    },
    localSeo: {
      issues: [],
      summary: { errors: 0, pagesScanned: 411, warnings: 0 },
    },
    urlParity: {
      addedLocally: [],
      errors: 0,
      liveCount: 410,
      localCount: 410,
      removedFromLocal: [],
      shared: 410,
      warnings: 0,
    },
  });

  const markdown = buildReleaseGateMarkdown(result);

  assert.match(markdown, /Status: pass/);
  assert.match(markdown, /Ready for batch deploy: yes/);
  assert.match(markdown, /Deploy-pending live issues: 1/);
});

test("only the explicit localization release accepts the 306 planned URLs", () => {
  const langs = ["ja", "ko", "es", "it", "pt-BR", "pt"];
  const groups = [
    routes.toolsIndex,
    routes.articlesIndex,
    ...Object.values(routes.tool),
    ...Object.values(routes.category),
  ];
  const additions = langs
    .flatMap((lang) => [
      ...groups.map((group) => group[lang]),
      ...readdirSync(`src/content/articles/${lang}`)
        .filter((name) => name.endsWith(".md"))
        .map((name) => routes.articlesIndex[lang] + name.slice(0, -3) + "/"),
    ])
    .map((route) => SITE_URL + route);
  const input = {
    localSeo: {
      summary: { errors: 0, warnings: 0, pagesScanned: 718, sitemapUrls: 717 },
    },
    liveSeo: {
      summary: { errors: 0, warnings: 0, pagesScanned: 411, sitemapUrls: 411 },
    },
    urlParity: {
      addedLocally: additions,
      removedFromLocal: [],
      errors: 0,
      warnings: 0,
      siteUrl: SITE_URL,
      liveCount: 411,
      localCount: 717,
      shared: 411,
    },
  };
  assert.equal(buildReleaseGate(input).status, "block");
  const release = { ...input, localizationRelease: true };
  const passed = buildReleaseGate(release);
  assert.equal(passed.status, "pass");
  assert.equal(passed.summary.urlParity.addedLocally, 306);
  assert.match(buildReleaseGateMarkdown(passed), /Localization release/);

  const other = SITE_URL + "/ja/articles/unplanned/";
  for (const change of [
    { addedLocally: [] },
    { addedLocally: additions.slice(1) },
    { addedLocally: [...additions, other] },
    { addedLocally: [other, ...additions.slice(1)] },
    { addedLocally: [additions[1], ...additions.slice(1)] },
    { removedFromLocal: [SITE_URL + "/about/"] },
    { shared: 410 },
    { warnings: 1 },
  ]) {
    const result = buildReleaseGate({
      ...release,
      urlParity: { ...input.urlParity, ...change },
    });
    assert.equal(result.status, "block");
  }
  assert.equal(
    buildReleaseGate({
      ...release,
      localSeo: { summary: { ...input.localSeo.summary, warnings: 1 } },
    }).status,
    "block",
  );
  assert.equal(
    buildReleaseGate({
      ...release,
      liveSeo: { summary: { ...input.liveSeo.summary, errors: 1 } },
    }).status,
    "block",
  );
});
