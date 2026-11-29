import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { cleanBody, extractMetadata } from "./migrate-articles.mjs";

test("body cleanup removes comments and the opening H1 while preserving Markdown", () => {
  assert.equal(
    cleanBody(
      "<!-- metadata -->\r\n# Title\r\n\r\n## Section\r\nKnit<!-- note -->ting **guide**.",
    ),
    "## Section\nKnitting **guide**.\n",
  );
});

test("body cleanup removes comments reconstructed by earlier removals", () => {
  const cleaned = cleanBody(
    "<<!-- first -->!-- hidden -->\n# Title\n\nVisible text",
  );
  assert.equal(cleaned, "Visible text\n");
  assert.equal(cleanBody(cleaned), cleaned);
});

test("metadata with an empty title cannot consume the next line", () => {
  for (const newline of ["\n", "\r\n"]) {
    const comment = [
      "<!--",
      "TITLE TAG: ",
      " META DESCRIPTION : Description",
      "-->",
    ].join(newline);
    assert.equal(extractMetadata(comment).title, null);
    assert.equal(extractMetadata(comment).description, "Description");
  }
});

test("the migration rejects a missing or invalid single-article selector before reading the vault", () => {
  const script = fileURLToPath(
    new URL("./migrate-articles.mjs", import.meta.url),
  );
  for (const args of [
    ["--single"],
    ["--single", "--dry-run"],
    ["--single", "5"],
  ]) {
    const result = spawnSync(process.execPath, [script, ...args], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /--single requires a two-digit article number/);
  }
});

const migrationScriptSource = readFileSync(
  new URL("./migrate-articles.mjs", import.meta.url),
  "utf8",
);

test("category header parsing does not use a backtracking-prone regex", () => {
  assert.doesNotMatch(
    migrationScriptSource,
    /CATEGORY_HEADER_PATTERN\s*=/,
    "category headers should be parsed without the Sonar S5852 regex hotspot",
  );
});

test("category headers are parsed without running the migration script", async () => {
  const { parseCategoryHeader } = await import("./migrate-articles.mjs");

  assert.equal(
    parseCategoryHeader("Gauge & Calculations"),
    "gauge-calculations",
  );
  assert.equal(
    parseCategoryHeader("Gauge & Calculations (6)"),
    "gauge-calculations",
  );
  assert.equal(parseCategoryHeader("  Yarn (8)  "), "yarn");
  assert.equal(parseCategoryHeader("- 05 - article title"), null);
  assert.equal(parseCategoryHeader("Unknown Category (3)"), null);
  assert.equal(parseCategoryHeader("Yarn (not-a-count)"), null);
});
