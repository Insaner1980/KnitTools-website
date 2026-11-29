import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

function read(path) {
  return readFileSync(path, "utf8");
}

function normalizeText(text) {
  return text.replace(/\s+/g, " ").trim();
}

function extractRule(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(
    new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\n\\s*\\}`),
  );
  assert.ok(match, `Missing CSS rule for ${selector}`);
  return match[1];
}

// Kaikki paluulinkit käyttävät yhteistä PillLink-komponenttia: sama
// paperinen pilleri ja nuolinappi kaikilla sivuilla ja kielillä.
function assertUsesPillLink(source, path) {
  assert.match(
    source,
    /import PillLink from "[./]+(components\/)?PillLink\.astro";/,
    path,
  );
  assert.match(source, /<PillLink\s+href=/, path);
  assert.doesNotMatch(source, /class="eyebrow-back"/, path);
  assert.doesNotMatch(source, /\n\s*\.(eyebrow-back|back a)\s*\{/, path);
  assert.doesNotMatch(source, />(←|&larr;) /, path);
}

test("pill link component is a flat paper pill with an arrow badge", () => {
  const pillLink = read("src/components/PillLink.astro");

  assert.match(pillLink, /"pill-link"/);
  assert.match(pillLink, /direction\?: "back" \| "forward"/);
  assert.match(pillLink, /<span class="arrow" aria-hidden="true">/);
  assert.match(extractRule(pillLink, ".pill-link"), /var\(--font-label\)/);
  assert.doesNotMatch(extractRule(pillLink, ".pill-link"), /uppercase/);
});

test("localized tool pages use the English tool hero heading pattern", () => {
  const source = read("src/components/LocalizedToolPage.astro");
  const toolPageCss = read("src/styles/tool-page.css");

  assert.doesNotMatch(source, /toolEyebrow/);
  assert.doesNotMatch(source, /class="tool-eyebrow"/);
  assert.match(source, /import "\.\.\/styles\/tool-page\.css";/);
  assertUsesPillLink(source, "src/components/LocalizedToolPage.astro");
  for (const page of [
    "cast-on-calculator",
    "knitting-abbreviations",
    "knitting-size-charts",
    "needle-size-chart",
    "yarn-estimator",
    "yarn-weight-chart",
  ]) {
    const path = `src/pages/tools/${page}.astro`;
    const pageSource = read(path);
    assert.match(
      pageSource,
      /import "\.\.\/\.\.\/styles\/tool-page\.css";/,
      page,
    );
    assertUsesPillLink(pageSource, path);
  }
  assert.match(
    extractRule(toolPageCss, ".tool-hero h1"),
    /var\(--font-display\)/,
  );
});

test("article pages use the shared back link", () => {
  assertUsesPillLink(
    read("src/layouts/ArticleLayout.astro"),
    "src/layouts/ArticleLayout.astro",
  );
  assertUsesPillLink(
    read("src/pages/screens.astro"),
    "src/pages/screens.astro",
  );
});

test("article category pages use the shared back link", () => {
  const paths = [
    "src/pages/articles/category/[slug].astro",
    "src/pages/fi/artikkelit/kategoria/[slug].astro",
    "src/pages/sv/artiklar/kategori/[slug].astro",
    "src/pages/de/artikel/kategorie/[slug].astro",
    "src/pages/fr/articles/[...slug].astro",
    "src/pages/no/artikler/[...slug].astro",
    "src/pages/nl/artikelen/[...slug].astro",
    "src/pages/da/artikler/[...slug].astro",
  ];

  for (const path of paths) {
    assertUsesPillLink(read(path), path);
  }
});

test("article category headings inherit the category palette", () => {
  const listing = read("src/styles/listing.css");

  assert.match(
    listing,
    /\.cat-header-section\s*\{[^}]*color: var\(--tool-block-ink\)/,
  );
  assert.doesNotMatch(
    extractRule(listing, ".cat-header-section h1"),
    /\bcolor:\s*var\(--ink\)/,
  );
});

test("homepage hero uses one descriptive visible h1", () => {
  const hero = read("src/components/home/HomeHero.astro");
  const wordmark = read("src/components/home/HomeWordmark.astro");
  const h1s = hero.match(/<h1[\s\S]*?<\/h1>/g) ?? [];

  assert.equal(h1s.length, 1, "Hero should include exactly one visible h1");
  assert.match(
    normalizeText(h1s[0]),
    /The knitting and crochet app that keeps your place\./,
  );
  // Sanamerkki on kuva, jonka nimi on KnitTools; kirjaimet eivät ole otsikkoa.
  assert.match(wordmark, /role="img" aria-label="KnitTools"/);
  assert.doesNotMatch(wordmark, /<h1\b/);
});

test("the autoplay demo caption stays outside live regions", () => {
  const hero = read("src/components/home/HomeHero.astro");
  const caption = hero.match(/<div class="caption"[^>]*>/)?.[0];

  assert.ok(caption);
  assert.doesNotMatch(caption, /\baria-live=|\brole="(?:alert|log|status)"/);
});

test("homepage features copy and FAQ stay specific", () => {
  const index = read("src/pages/index.astro");
  const features = read("src/components/home/HomeFeatures.astro");
  const faq = read("src/components/home/HomeFaq.astro");
  const featureCopy =
    "Start with knitting or crochet, and keep your counter, pattern, yarn and notes together.";

  assert.match(
    normalizeText(features),
    new RegExp(featureCopy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
  );
  assert.match(index, /<HomeFaq\b/);
  assert.match(faq, /aria-labelledby="questions-title"/);
  assert.match(
    faq,
    /<h2 id="questions-title">Frequently asked questions<\/h2>/,
  );
  assert.match(faq, /<details>/);
  assert.match(faq, /data-release-availability=/);

  for (const question of [
    "What is KnitTools?",
    "What does KnitTools include?",
    "Does KnitTools support crochet?",
    "Is KnitTools available yet?",
    "Does KnitTools have ads or accounts?",
  ]) {
    assert.match(
      faq,
      new RegExp(question.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }
  assert.match(
    faq,
    /No ads\. No account required\. Your project data stays on your device\. Basic crash reports may be used to help find and fix bugs\./,
  );
  assert.doesNotMatch(faq, /Does KnitTools have ads or tracking\?/);
  assert.doesNotMatch(faq, /No unnecessary tracking/);
});

test("homepage privacy card keeps the requested device-local copy", () => {
  const trust = read("src/components/home/HomeTrust.astro");

  assert.match(trust, /No ads\. No account needed\./);
  assert.match(
    normalizeText(trust),
    /Your stash, patterns, and projects stay on your device\./,
  );
  assert.doesNotMatch(trust, /nothing sold, nothing tracked/);
});

test("cast-on calculator keeps labels connected after assigning unique input IDs", () => {
  const component = read("src/components/CastOnCalculator.astro");
  const source = read("src/scripts/castOnCalculator.ts");

  assert.match(component, /<label for="gauge"/);
  assert.match(component, /<label for="width"/);
  assert.match(component, /class="result-area" aria-live="polite"/);
  assert.match(source, /label\[for="gauge"\]/);
  assert.match(source, /label\[for="width"\]/);
  assert.match(source, /gaugeLabel\.setAttribute\("for", gaugeInput\.id\)/);
  assert.match(source, /widthLabel\.setAttribute\("for", widthInput\.id\)/);
  assert.doesNotMatch(
    source,
    /previousElementSibling[\s\S]*?setAttribute\(\s*"for"/,
  );
});

test("English needle size search filters table rows on input", () => {
  const source = read("src/pages/tools/needle-size-chart.astro");

  assert.match(source, /searchInput\.addEventListener\("input",/);
  assert.match(source, /row\.style\.display = match \? "" : "none"/);
  assert.match(source, /noResults\.hidden = visibleCount > 0/);
});

test(
  "Astro verification wrapper returns the npm failure exit code",
  { skip: process.platform !== "win32" },
  () => {
    const scriptPath = resolve("tools/astro.ps1").replaceAll("'", "''");
    const result = spawnSync(
      "pwsh",
      [
        "-NoProfile",
        "-Command",
        `$PSNativeCommandUseErrorActionPreference = $false; function npm { & cmd.exe /c exit 7 }; & '${scriptPath}'; exit $LASTEXITCODE`,
      ],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 7, result.stderr || result.stdout);
  },
);

test("Bulgaria uses the euro pricing tier", async () => {
  const { getPricingTier } = await import("../src/config/pricing.ts");

  assert.equal(getPricingTier("BG"), "EU");
});

test("WPI input disables transitions across the Astro component boundary", () => {
  const source = read("src/pages/tools/yarn-weight-chart.astro");

  assert.match(
    source,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*?:global\(\.wpi-input\)[\s\S]*?transition: none;/,
  );
});
