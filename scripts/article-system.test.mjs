import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { languages } from "../src/i18n/config.ts";
import { routes } from "../src/i18n/routes.ts";

const ORIGINAL_LANGS = ["en", "fi", "de", "sv", "no", "fr", "nl", "da"];
const ARTICLE_LANGS = [
  ...ORIGINAL_LANGS,
  "ja",
  "ko",
  "es",
  "it",
  "pt-BR",
  "pt",
];
const CATEGORY_SLUGS = [
  "gauge-calculations",
  "yarn",
  "needles",
  "techniques",
  "app-tools",
];
const ARTICLE_PREFIXES = {
  en: "/articles/",
  fi: "/fi/artikkelit/",
  de: "/de/artikel/",
  sv: "/sv/artiklar/",
  no: "/no/artikler/",
  fr: "/fr/articles/",
  nl: "/nl/artikelen/",
  da: "/da/artikler/",
  ja: "/ja/articles/",
  ko: "/ko/articles/",
  es: "/es/articulos/",
  it: "/it/articoli/",
  "pt-BR": "/pt-br/artigos/",
  pt: "/pt/artigos/",
};
const ORIGINAL_ARTICLE_URL_COUNT = 352;
const ORIGINAL_ARTICLE_URL_HASH =
  "e276326d04ccfc1a3048a3d255789ae36ae09d3a4e4f63ab2c7fc6985e85074e";

const EXPECTED_ARTICLE_URL_COUNT = 616;
const EXPECTED_ARTICLE_URL_HASH =
  "f5e38f56f3ef0acace5e4e083b0d7ed81fe4ec9ae0594b236b069306b3fea18a";

function readSource(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function walkMarkdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdownFiles(fullPath);
    return entry.isFile() && /\.mdx?$/.test(entry.name) ? [fullPath] : [];
  });
}

function frontmatterField(frontmatter, field) {
  const match = frontmatter.match(
    new RegExp(`^${field}:\\s*(?:["']([^"']*)["']|([^\\r\\n]+))`, "m"),
  );
  return match ? (match[1] ?? match[2]).trim() : undefined;
}

function parseArticleEntries() {
  const articlesDir = path.join("src", "content", "articles");
  return walkMarkdownFiles(articlesDir).map((filePath) => {
    const source = readSource(filePath);
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    const relativePath = path
      .relative(articlesDir, filePath)
      .replaceAll("\\", "/");
    const parts = relativePath.split("/");
    const langFromPath = parts.length === 1 ? "en" : parts[0];
    const slug = path.basename(relativePath).replace(/\.mdx?$/, "");

    return {
      category: frontmatterField(frontmatter, "category"),
      categoryOrder: frontmatterField(frontmatter, "categoryOrder"),
      draft: frontmatterField(frontmatter, "draft"),
      lang: frontmatterField(frontmatter, "lang") ?? "en",
      langFromPath,
      relativePath,
      slug,
      translationKey: frontmatterField(frontmatter, "translationKey"),
    };
  });
}

function parseArticleTranslations() {
  const source = readSource(path.join("src", "i18n", "articles.ts"));
  const translations = new Map();
  let currentKey;

  for (const line of source.split(/\r?\n/)) {
    const keyMatch = line.match(/^[ ]{2}"([^"]+)": \{$/);
    if (keyMatch) {
      currentKey = keyMatch[1];
      translations.set(currentKey, {});
      continue;
    }

    if (!currentKey) continue;

    const pathMatch = line.match(/^[ ]{4}"?([\w-]+)"?: "([^"]+)",?$/);
    if (pathMatch) {
      translations.get(currentKey)[pathMatch[1]] = pathMatch[2];
    } else if (/^[ ]{2}\},?$/.test(line)) {
      currentKey = undefined;
    }
  }

  return translations;
}

function collectArticleSystemUrls(langs) {
  const urls = new Set();
  for (const group of [
    routes.articlesIndex,
    ...Object.values(routes.category),
    ...parseArticleTranslations().values(),
  ]) {
    for (const lang of langs) {
      assert.ok(group[lang], `missing article URL for ${lang}`);
      urls.add(group[lang]);
    }
  }
  return [...urls].sort();
}

function translationKeyFor(entry) {
  return entry.translationKey ?? entry.slug;
}

test("article system keeps indexed URL sources unchanged", () => {
  for (const [langs, count, hash] of [
    [ORIGINAL_LANGS, ORIGINAL_ARTICLE_URL_COUNT, ORIGINAL_ARTICLE_URL_HASH],
    [ARTICLE_LANGS, EXPECTED_ARTICLE_URL_COUNT, EXPECTED_ARTICLE_URL_HASH],
  ]) {
    const urls = collectArticleSystemUrls(langs);
    assert.equal(urls.length, count);
    assert.equal(
      crypto
        .createHash("sha256")
        .update(urls.join("\n") + "\n")
        .digest("hex"),
      hash,
    );
  }
});

test("article content frontmatter stays aligned with the translation map", () => {
  const entries = parseArticleEntries();
  const translations = parseArticleTranslations();
  const entriesByKey = new Map();
  assert.deepEqual([...translations.keys()].sort(), [
    "at-the-same-time-knitting",
    "best-knitting-apps",
    "best-yarn-for-beginners",
    "circular-vs-straight-vs-dpn",
    "digital-vs-physical-row-counters",
    "essential-knitting-tools",
    "fix-dropped-stitches",
    "free-knitting-calculators",
    "gauge-doesnt-match",
    "gauge-swatch-step-by-step",
    "how-many-stitches-to-cast-on",
    "how-much-yarn-do-i-need",
    "how-to-block-knitting",
    "how-to-knit-hat",
    "how-to-knit-socks",
    "how-to-measure-knitting-gauge",
    "how-to-read-knitting-pattern",
    "how-to-read-yarn-label",
    "how-to-substitute-yarn",
    "identify-mystery-yarn",
    "increase-decrease-evenly",
    "join-new-ball-of-yarn",
    "knit-first-scarf",
    "knitting-needle-materials",
    "knitting-pattern-repeats",
    "knitting-pattern-sizes-and-fit",
    "needle-size-for-beginners",
    "organize-knitting-projects",
    "pick-up-stitches",
    "seam-knitted-pieces",
    "track-knitting-time",
    "track-rows-knitting",
    "what-is-gauge-in-knitting",
    "why-knitting-curls",
    "yarn-fibers-compared",
    "yarn-for-blanket",
    "yarn-for-sweater",
    "yarn-weight-substitution",
  ]);
  for (const entry of entries) {
    assert.ok(
      ARTICLE_LANGS.includes(entry.langFromPath),
      `${entry.relativePath} is in an unknown language directory`,
    );
    assert.equal(
      entry.lang,
      entry.langFromPath,
      `${entry.relativePath} lang must match its folder`,
    );
    assert.ok(entry.category, `${entry.relativePath} is missing category`);
    assert.ok(
      CATEGORY_SLUGS.includes(entry.category),
      `${entry.relativePath} has invalid category ${entry.category}`,
    );
    assert.ok(
      entry.categoryOrder,
      `${entry.relativePath} is missing categoryOrder`,
    );
    assert.match(
      entry.categoryOrder,
      /^[1-9]\d*$/,
      `${entry.relativePath} categoryOrder must be a positive integer`,
    );

    if (entry.langFromPath !== "en") {
      assert.ok(
        entry.translationKey,
        `${entry.relativePath} is missing translationKey`,
      );
    }

    const key = translationKeyFor(entry);
    if (!entriesByKey.has(key)) entriesByKey.set(key, []);
    entriesByKey.get(key).push(entry);
  }

  assert.equal(entries.length, 532);
  assert.equal(translations.size, 38);

  for (const [key, localizedEntries] of entriesByKey) {
    const languages = new Set(
      localizedEntries.map((entry) => entry.langFromPath),
    );
    assert.deepEqual(
      [...languages].sort(),
      [...ARTICLE_LANGS].sort(),
      `${key} must have one file per language`,
    );
    assert.ok(
      translations.has(key),
      `${key} is missing from articleTranslations`,
    );

    const original = localizedEntries.find((entry) => entry.lang === "en");
    assert.deepEqual(
      Object.keys(translations.get(key)).sort(),
      [...ARTICLE_LANGS].sort(),
      key,
    );
    for (const entry of localizedEntries) {
      assert.equal(entry.draft ?? "false", "false", entry.relativePath);
      assert.equal(entry.category, original.category, entry.relativePath);
      assert.equal(
        entry.categoryOrder,
        original.categoryOrder,
        entry.relativePath,
      );
      const mappedPath = translations.get(key)[entry.langFromPath];
      assert.equal(
        mappedPath,
        `${ARTICLE_PREFIXES[entry.langFromPath]}${entry.slug}/`,
        `${entry.relativePath} path must match articleTranslations`,
      );
    }
  }
});

test("localized category ordering is deterministic within each category", () => {
  const byLanguageCategoryOrder = new Map();

  for (const entry of parseArticleEntries()) {
    const key = `${entry.langFromPath}:${entry.category}:${entry.categoryOrder}`;
    const existing = byLanguageCategoryOrder.get(key);
    assert.equal(
      existing,
      undefined,
      `${entry.relativePath} duplicates categoryOrder with ${existing}`,
    );
    byLanguageCategoryOrder.set(key, entry.relativePath);
  }
});

test("localized article markdown does not link app mentions to the English home page", () => {
  const rootLinks = parseArticleEntries()
    .filter((entry) => entry.langFromPath !== "en")
    .flatMap((entry) => {
      const source = readSource(
        path.join("src", "content", "articles", entry.relativePath),
      );

      return source
        .split(/\r?\n/)
        .map((line, index) => ({
          location: `${entry.relativePath}:${index + 1}`,
          line,
        }))
        .filter(({ line }) => line.includes("](/)"));
    });

  assert.deepEqual(rootLinks, []);
});

test("article routes use shared visibility, category, and alternate helpers", () => {
  const englishRoute = readSource(
    path.join("src", "pages", "articles", "[...slug].astro"),
  );
  assert.match(englishRoute, /isArticleVisibleForLang\(article,\s*"en"\)/);
  assert.match(
    englishRoute,
    /getArticleAlternates\(article,\s*visibleArticles\)/,
  );

  for (const routePath of [
    path.join("src", "pages", "no", "artikler", "[...slug].astro"),
    path.join("src", "pages", "fr", "articles", "[...slug].astro"),
    path.join("src", "pages", "nl", "artikelen", "[...slug].astro"),
    path.join("src", "pages", "da", "artikler", "[...slug].astro"),
    path.join("src", "pages", "ja", "articles", "[...slug].astro"),
    path.join("src", "pages", "[lang]", "[...path].astro"),
  ]) {
    const route = readSource(routePath);
    assert.match(route, /buildLocalizedArticleStaticPaths/);
    assert.doesNotMatch(route, /CATEGORY_ORDER\.filter\(\(category\)/);
  }
});

test("app languages have a complete public tool set", () => {
  const brand = readSource("src/config/brand.ts")
    .split("APP_LANGUAGES = [")[1]
    .split("] as const")[0];
  const app = [...brand.matchAll(/\["([^"]+)",/g)]
    .map(([, id]) => (id === "nb" ? "no" : id))
    .sort();
  assert.deepEqual(app, Object.keys(languages).sort());
  assert.deepEqual(app, [...ARTICLE_LANGS].sort());
  const keys = [
    "castOnCalculator",
    "yarnEstimator",
    "needleSizeChart",
    "yarnWeightChart",
    "knittingAbbreviations",
    "knittingSizeCharts",
  ];
  assert.deepEqual(Object.keys(routes.tool).sort(), keys.sort());
  for (const key of keys) {
    assert.deepEqual(
      Object.keys(routes.tool[key]).sort(),
      [...ARTICLE_LANGS].sort(),
    );
  }
  for (const lang of ARTICLE_LANGS) {
    const paths = keys.map((key) => routes.tool[key][lang]);
    assert.equal(new Set(paths).size, keys.length, lang);
    for (const url of paths)
      assert.ok(url.startsWith(routes.toolsIndex[lang]), url);
  }
});
