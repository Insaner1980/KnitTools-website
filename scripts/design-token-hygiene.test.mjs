import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const read = (path) => readFileSync(path, "utf8");
const normalizePath = (path) => path.replaceAll("\\", "/");

const collectSourceFiles = (dir, files = []) => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      collectSourceFiles(path, files);
    } else if (/\.(astro|css|js|mjs|ts)$/.test(entry)) {
      files.push(path);
    }
  }
  return files;
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const cssBlock = (source, selector) => {
  const match = source.match(
    new RegExp(`${escapeRegExp(selector)}\\s*\\{([\\s\\S]*?)\\n\\s*\\}`),
  );
  assert.ok(match, `Missing CSS block for ${selector}`);
  return match[1];
};

const articleListingPages = [
  "src/pages/articles/index.astro",
  "src/pages/fi/artikkelit/index.astro",
  "src/pages/de/artikel/index.astro",
  "src/pages/sv/artiklar/index.astro",
  "src/pages/nl/artikelen/[...slug].astro",
  "src/pages/no/artikler/[...slug].astro",
  "src/pages/fr/articles/[...slug].astro",
  "src/pages/da/artikler/[...slug].astro",
];

const articleCategoryPages = [
  "src/pages/articles/category/[slug].astro",
  "src/pages/fi/artikkelit/kategoria/[slug].astro",
  "src/pages/de/artikel/kategorie/[slug].astro",
  "src/pages/sv/artiklar/kategori/[slug].astro",
  "src/pages/nl/artikelen/[...slug].astro",
  "src/pages/no/artikler/[...slug].astro",
  "src/pages/fr/articles/[...slug].astro",
  "src/pages/da/artikler/[...slug].astro",
];

const sizeChartFiles = [
  "src/pages/tools/knitting-size-charts.astro",
  "src/pages/fi/tyokalut/neulekokotaulukot.astro",
  "src/pages/de/werkzeuge/groessentabellen-stricken.astro",
  "src/pages/sv/verktyg/storlekstabeller-stickning.astro",
  "src/pages/no/verktoy/storrelsestabeller-strikking.astro",
  "src/pages/fr/outils/tableaux-tailles-tricot.astro",
  "src/components/dutch-tools/DutchKnittingSizeChartsPage.astro",
  "src/components/danish-tools/DanishKnittingSizeChartsPage.astro",
];

describe("design token hygiene", () => {
  it("keeps JS-created calculator error elements globally styleable", () => {
    // Laskurien yhteiset tyylit ovat globaalissa tool-page.css:ssä, joten
    // JS:n luomat .form-error- ja .tool-result-elementit saavat tyylinsä.
    const toolPageCss = read("src/styles/tool-page.css");
    assert.match(
      read("src/scripts/castOnCalculator.ts"),
      /className = "form-error"/,
    );
    assert.match(
      read("src/components/YarnEstimator.astro"),
      /className = "form-error"/,
    );
    assert.match(toolPageCss, /\n\.form-error \{/);
    assert.match(toolPageCss, /\n\.tool-result \{/);
    for (const path of [
      "src/components/CastOnCalculator.astro",
      "src/components/YarnEstimator.astro",
    ]) {
      assert.doesNotMatch(read(path), /\n\s*\.form-error\s*\{/, path);
    }
  });

  it("does not keep removed landing and stripe-offset scaffolding in global CSS", () => {
    const globalCss = read("src/styles/global.css");
    for (const pattern of [
      "body.landing",
      ".rule-thin",
      ".rule-double",
      "--safe-pr-desktop",
      "--safe-pr-mobile",
      "--stripe-width-desktop",
      "--stripe-width-mobile",
      "--stripe-column-width-desktop",
      "--stripe-column-width-mobile",
      ".feature-text",
      ".reveal {",
      ".reveal.visible",
      ".reveal-left",
      ".reveal-right",
      ".reveal-delay-",
      "transition-delay: var(--reveal-delay",
    ]) {
      assert.ok(!globalCss.includes(pattern), pattern);
    }
  });

  it("keeps reveal clipping scoped to clip reveal elements", () => {
    const globalCss = read("src/styles/global.css");
    const revealedBlock = cssBlock(
      globalCss,
      "html.reveal-animations [data-reveal].is-revealed",
    );
    const clipRevealedBlock = cssBlock(
      globalCss,
      'html.reveal-animations [data-reveal="clip"].is-revealed',
    );
    const revealScript = read("src/scripts/revealAnimations.ts");
    const revealAllBlock = revealScript.match(
      /const revealAll =[\s\S]*?const markRevealed/,
    )?.[0];
    const setAllElementsCall = revealAllBlock?.match(
      /gsap\.set\(elements,\s*\{[\s\S]*?\n\s*\}\);/,
    )?.[0];

    assert.doesNotMatch(revealedBlock, /clip-path:/);
    assert.match(clipRevealedBlock, /clip-path:\s*inset\(0 0 0 0\)/);
    assert.ok(revealAllBlock, "Missing revealAll implementation");
    assert.ok(setAllElementsCall, "Missing revealAll gsap.set(elements) call");
    assert.match(revealAllBlock, /clipRevealElements/);
    assert.doesNotMatch(setAllElementsCall, /clipPath:/);
  });

  it("does not define typography custom properties without a source usage", () => {
    const files = collectSourceFiles("src");
    const definitions = [
      ...read("src/styles/typography.css").matchAll(
        /(--ts-[A-Za-z0-9_-]+)\s*:/g,
      ),
    ].map((match) => match[1]);

    for (const token of definitions) {
      const usagePattern = new RegExp(
        `var\\(\\s*${escapeRegExp(token)}(?![A-Za-z0-9_-])`,
      );
      const usedOutsideDefinitionFile = files
        .filter((path) => normalizePath(path) !== "src/styles/typography.css")
        .some((path) => usagePattern.test(read(path)));
      assert.ok(usedOutsideDefinitionFile, `${token} is defined but unused`);
    }
  });

  it("keeps duplicated editorial palette hexes out of reviewed components", () => {
    const componentPaths = [
      "src/components/ArticleCard.astro",
      "src/components/Footer.astro",
      "src/components/Navbar.astro",
      "src/components/ToolsIndexPage.astro",
      ...readdirSync(new URL("../src/components/home/", import.meta.url)).map(
        (file) => `src/components/home/${file}`,
      ),
      "src/styles/home.css",
    ];

    for (const path of componentPaths) {
      const source = read(path);
      for (const color of ["#2a1e17", "#f4ead9", "#a05038", "#4a382c"]) {
        assert.ok(!source.includes(color), `${path} duplicates ${color}`);
      }
    }
  });

  it("keeps card foreground and background pairs contrast-safe", () => {
    // Artikkelikortit ovat kategorian värisiä: tausta ja teksti tulevat
    // samasta AA-tarkistetusta parista (--tool-block / --tool-block-ink).
    // Työkalulistaus käyttää etusivun ohjekortteja.
    const listingCss = read("src/styles/listing.css");
    const articleCard = read("src/components/ArticleCard.astro");
    const toolsIndex = read("src/components/ToolsIndexPage.astro");
    const card = cssBlock(listingCss, ".stitched-card");

    assert.match(card, /background: var\(--grain\), var\(--tool-block\);/);
    assert.match(card, /color: var\(--tool-block-ink\);/);
    assert.match(
      cssBlock(listingCss, ".stitched-card .card-desc"),
      /color: inherit;/,
    );
    assert.match(
      toolsIndex,
      /class:list=\{\["pattern-card", tool\.className\]\}/,
    );
    for (const source of [articleCard, listingCss]) {
      assert.doesNotMatch(source, /\.card-desc\s*\{[^}]*opacity:/);
      assert.doesNotMatch(source, /\.card-meta\s*\{[^}]*opacity:/);
    }
  });

  it("keeps tool cards light with an AA-safe accent per tool colour", () => {
    const globalCss = read("src/styles/global.css");
    const card = cssBlock(globalCss, ".form-card");

    assert.match(card, /--paper:\s*var\(--card\);/);
    assert.match(card, /--ink:\s*var\(--text-on-light\);/);
    assert.match(card, /--terracotta:\s*var\(--tool-ink\);/);
    assert.match(card, /outline: 3px dashed var\(--cut-line\);/);
    for (const variant of ["rust", "ochre", "olive", "teal", "rose", "brown"]) {
      const block = cssBlock(globalCss, `.variant-${variant}`);
      assert.match(block, /--tool:/, variant);
      assert.match(block, /--tool-ink:/, variant);
      assert.match(block, /--tool-block:/, variant);
      assert.match(block, /--tool-block-ink:/, variant);
    }
    assert.ok(!globalCss.includes("variant-sand"));
    assert.ok(!globalCss.includes("variant-terracotta"));
  });

  it("keeps yarn weight chart category rows dark on sand cards", () => {
    const yarnWeightChart = read("src/pages/tools/yarn-weight-chart.astro");

    for (const selector of [
      ".cat-summary",
      ".cat-heading",
      ".cat-num",
      ".cat-name",
      ".cat-regional",
      ".cat-toggle",
      ".cat-row dt",
      ".cat-row dd",
    ]) {
      assert.match(
        cssBlock(yarnWeightChart, selector),
        /color:\s*var\(--text-on-light\);/,
        selector,
      );
    }
  });
});

describe("accessibility hygiene", () => {
  it("keeps article listings and footer heading levels structural", () => {
    const articleCard = read("src/components/ArticleCard.astro");
    assert.match(articleCard, /headingLevel/);
    assert.match(articleCard, /<HeadingTag class="card-title"/);

    for (const path of articleListingPages) {
      const source = read(path);
      assert.doesNotMatch(source, /<p class="cat-eyebrow"/, path);
      assert.match(source, /<h2 class="cat-eyebrow"/, path);
    }

    for (const path of articleCategoryPages) {
      assert.match(read(path), /headingLevel=\{2\}/, path);
    }

    const footer = read("src/components/Footer.astro");
    assert.doesNotMatch(footer, /<h4\b/);
    assert.match(footer, /<h2>{t\("tools"\)}<\/h2>/);
  });

  it("gives visible form controls an accessible name", () => {
    const missingNames = [];

    for (const path of collectSourceFiles("src")) {
      if (!/\.astro$/.test(path)) continue;
      const source = read(path);
      const labels = new Set(
        [...source.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/g)].map(
          (match) => match[1],
        ),
      );

      for (const match of source.matchAll(/<input\b[\s\S]*?(?:\/>|>)/g)) {
        const tag = match[0];
        if (/\btype=["']hidden["']/.test(tag)) continue;
        if (/\bclass=["'][^"']*visually-hidden/.test(tag)) continue;

        const id = tag.match(/\bid=["']([^"']+)["']/)?.[1];
        const previousLabelStart = source.lastIndexOf("<label", match.index);
        const previousLabelEnd = source.lastIndexOf("</label>", match.index);
        const isInsideLabel = previousLabelStart > previousLabelEnd;
        const hasName =
          /\baria-label=|\baria-labelledby=|\btitle=/.test(tag) ||
          (id && labels.has(id)) ||
          isInsideLabel;

        if (!hasName) {
          const line = source.slice(0, match.index).split(/\r?\n/).length;
          missingNames.push(`${normalizePath(path)}:${line}`);
        }
      }
    }

    assert.deepEqual(missingNames, []);
  });

  it("keeps every English abbreviation and its filters in the Japanese lookup", () => {
    const entries = (path) =>
      [
        ...read(path).matchAll(
          /abbr: "([^"]+)",[^}]*?categories: (\[[^\]]+\])/g,
        ),
      ].map(([, label, categories]) => [label, JSON.parse(categories)]);
    const reference = entries("src/pages/tools/knitting-abbreviations.astro");
    const japanese = entries(
      "src/components/japanese-tools/JapaneseKnittingAbbreviationsPage.astro",
    );
    assert.equal(reference.length, 54);
    assert.deepEqual(japanese, reference);
  });

  it("uses one keyboard-complete size-chart controller", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");
    const sizeChartControls = read("src/components/SizeChartControls.astro");
    const controller = read("src/scripts/sizeChartControls.ts");

    assert.ok(!baseLayout.includes("initSizeChartControls"));
    assert.match(sizeChartControls, /initSizeChartControls/);
    for (const key of ["ArrowRight", "ArrowLeft", "Home", "End", " "]) {
      assert.ok(controller.includes(key), key);
    }

    for (const path of sizeChartFiles) {
      const source = read(path);
      assert.match(source, /data-size-chart/, path);
      if (path === "src/pages/tools/knitting-size-charts.astro") {
        assert.match(source, /<SizeChartControls \/>/, path);
      } else {
        assert.match(source, /enableSizeChartControls/, path);
      }
      assert.match(source, /tabindex=\{[^}]+\}/, path);
      assert.doesNotMatch(
        source,
        /querySelectorAll<[^>]+>\("\.tab-btn"\)/,
        path,
      );
      assert.doesNotMatch(
        source,
        /querySelectorAll<[^>]+>\("\.unit-btn"\)/,
        path,
      );
    }
  });
});

describe("performance hygiene", () => {
  it("keeps page-wide scripts scoped to pages that need them", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");
    const toolsIndexPage = read("src/components/ToolsIndexPage.astro");

    assert.ok(!baseLayout.includes('querySelectorAll(".reveal")'));
    assert.ok(!baseLayout.includes("initSizeChartControls"));
    assert.match(toolsIndexPage, /enableRevealAnimations/);
    assert.match(toolsIndexPage, /data-reveal/);
    assert.doesNotMatch(toolsIndexPage, /IntersectionObserver/);
    assert.doesNotMatch(toolsIndexPage, /querySelectorAll\("\.reveal"\)/);
  });

  it("keeps only intentional animation dependencies in the runtime package manifest", () => {
    const manifest = JSON.parse(read("package.json"));
    const lockfile = JSON.parse(read("package-lock.json"));

    assert.match(manifest.dependencies.gsap, /^\^?3\./);
    assert.equal(manifest.dependencies.sharp, undefined);
    assert.match(lockfile.packages[""].dependencies.gsap, /^\^?3\./);
    assert.equal(lockfile.packages[""].dependencies.sharp, undefined);
    assert.ok(lockfile.packages["node_modules/gsap"]);
    // Astro uses Sharp as optional build tooling, never as a direct app dependency.
    assert.ok(
      lockfile.packages["node_modules/astro"].optionalDependencies.sharp,
    );
    assert.equal(lockfile.packages["node_modules/sharp"].optional, true);
  });

  it("caches regional pricing country lookup between page loads", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");

    assert.match(baseLayout, /sessionStorage/);
    assert.match(baseLayout, /knittools-pricing-country/);
  });

  it("keeps raised launch pricing tiers aligned with current Google Play prices", async () => {
    const { getPrice } = await import("../src/config/pricing.ts");

    for (const [tier, launch, permanent] of [
      ["US", "$9.99", "$14.99"],
      ["EU", "€9.99", "€14.99"],
      ["UK", "£8.99", "£12.99"],
      ["CA", "CAD 13.99", "CAD 19.99"],
      ["AU", "AUD 14.99", "AUD 22.99"],
      ["NZ", "NZD 16.99", "NZD 24.99"],
      ["CH", "CHF 9.90", "CHF 14.90"],
      ["NO", "NOK 99", "NOK 149"],
      ["SE", "SEK 99", "SEK 149"],
      ["DK", "DKK 69", "DKK 99"],
      ["JP", "JPY 1500", "JPY 2200"],
    ]) {
      assert.equal(getPrice("launch", tier), launch);
      assert.equal(getPrice("permanent", tier), permanent);
    }
  });

  it("uses browsing country instead of browser locale for regional pricing", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");

    assert.match(baseLayout, /fetch\("\/cdn-cgi\/trace"/);
    assert.match(baseLayout, /trace\.match\(\/\^loc=/);
    assert.doesNotMatch(baseLayout, /navigator\.languages?/);
    assert.doesNotMatch(baseLayout, /Intl\.Locale/);
  });

  it("uses tier-specific structured offers for the paid app price", () => {
    const pricing = read("src/config/pricing.ts");
    const indexPage = read("src/pages/index.astro");

    assert.match(pricing, /export function getStructuredOffers/);
    assert.match(pricing, /eligibleRegion/);
    assert.match(
      indexPage,
      /const structuredOffers = getStructuredOffers\(getPricePhase\(phase\)\)/,
    );
    assert.match(indexPage, /offers: structuredOffers/);
    assert.doesNotMatch(indexPage, /getStructuredPrice/);
  });

  it("keeps critical font preloads aligned with visible weights", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");
    const indexPage = read("src/pages/index.astro");

    assert.match(baseLayout, /href="\/fonts\/general-sans-600\.woff2"/);
    assert.match(baseLayout, /href="\/fonts\/lalezar-latin\.woff2"/);
    assert.doesNotMatch(
      baseLayout,
      /rel="preload"\s+href="\/fonts\/general-sans-500\.woff2"/,
    );
    // Teko-logofontti poistui, kun yläpalkki vaihtui sovelluskuvakkeeseen.
    assert.doesNotMatch(baseLayout, /teko/i);
    assert.match(baseLayout, /preloadDisplayFont = true/);
    // Etusivun sanamerkki on Lalezaria, joten display-fontti esiladataan.
    assert.doesNotMatch(indexPage, /preloadDisplayFont=\{false\}/);
  });

  it("draws the footer seal as a CSS watermark instead of an image", () => {
    const footer = read("src/components/Footer.astro");

    assert.match(footer, /mask: url\("\/logo\.webp"\)/);
    // Leima ei saa olla kuva; alatunnisteen kuvat ovat yläreunan tontun osia
    assert.doesNotMatch(footer, /<img\b[^>]*logo\.webp/);
    const images = footer.match(/<img\b[^>]*>/g) ?? [];
    assert.ok(images.every((tag) => /class="gnome-/.test(tag)));
  });

  it("keeps localized page back links aligned with English tool-page styling", () => {
    const localizedToolPage = read("src/components/LocalizedToolPage.astro");
    const articleLayout = read("src/layouts/ArticleLayout.astro");

    assert.ok(
      !localizedToolPage.includes('class="tool-eyebrow"'),
      "localized tool pages must not render a second tool/category eyebrow",
    );
    assert.ok(
      !localizedToolPage.includes(".tool-eyebrow"),
      "localized tool pages must not keep unused tool/category eyebrow CSS",
    );

    // Paluulinkki on yhteinen PillLink-komponentti kaikilla kielillä
    const pillLink = read("src/components/PillLink.astro");
    assert.match(
      localizedToolPage,
      /import PillLink from "\.\/PillLink\.astro";/,
    );
    assert.match(
      articleLayout,
      /import PillLink from "\.\.\/components\/PillLink\.astro";/,
    );
    assert.doesNotMatch(localizedToolPage, /\n\s*\.eyebrow(-back)?\s*\{/);
    assert.doesNotMatch(articleLayout, /\n\s*\.eyebrow-back\s*\{/);
    assert.match(
      cssBlock(pillLink, ".pill-link"),
      /font: 700 1\.05rem\/1\.2 var\(--font-label\);/,
    );
  });

  it("keeps Cloudflare Web Analytics out of the document head", () => {
    const baseLayout = read("src/layouts/BaseLayout.astro");
    const beacon = baseLayout.match(
      /<script\b[^>]*\ssrc="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js"[^>]*>/i,
    );

    assert.ok(beacon, "the exact Cloudflare beacon script must be present");
    assert.ok(beacon.index > baseLayout.indexOf("<body"));
    assert.ok(beacon.index < baseLayout.indexOf("</body>"));
    assert.match(beacon[0], /\bdefer\b/);
  });

  it("uses the shared GSAP reveal animation helper on all tool pages", () => {
    const home = read("src/pages/index.astro");
    const localizedToolPage = read("src/components/LocalizedToolPage.astro");
    const revealHelper = read("src/scripts/revealAnimations.ts");

    // Etusivulla on oma kevyt home.ts eikä GSAP-reveal-animaatioita.
    assert.doesNotMatch(home, /enableRevealAnimations/);
    assert.match(localizedToolPage, /enableRevealAnimations/);
    assert.match(localizedToolPage, /data-reveal-content/);
    assert.doesNotMatch(
      localizedToolPage,
      /<div data-reveal>\s*<slot name="content" \/>/,
    );
    assert.match(revealHelper, /from "gsap"/);
    assert.match(revealHelper, /from "gsap\/ScrollTrigger"/);
    assert.match(revealHelper, /gsap\.registerPlugin\(ScrollTrigger[,)]/);
    assert.match(revealHelper, /const prepareContentReveal/);
    assert.match(
      revealHelper,
      /querySelectorAll<HTMLElement>\("h2"\)[\s\S]*dataset\.reveal = "clip"/,
    );
    assert.match(revealHelper, /clipPath:\s*"inset\(0 0 0 0\)"/);
    assert.doesNotMatch(
      revealHelper,
      /onStart:\s*\(\)\s*=>\s*element\.classList\.add/,
    );
    assert.match(
      revealHelper,
      /const initClipReveal[\s\S]*gsap\.set\(element,\s*\{\s*clipPath:\s*"inset\(0 100% 0 0\)"\s*\}\)[\s\S]*duration:\s*0\.8[\s\S]*ease:\s*"power3\.inOut"[\s\S]*start:\s*"top 85%"/,
    );
    assert.match(
      revealHelper,
      /element\.dataset\.reveal === "clip"[\s\S]*initClipReveal\(element\)/,
    );

    for (const path of [
      "src/pages/tools/cast-on-calculator.astro",
      "src/pages/tools/yarn-estimator.astro",
      "src/pages/tools/needle-size-chart.astro",
      "src/pages/tools/yarn-weight-chart.astro",
      "src/pages/tools/knitting-abbreviations.astro",
      "src/pages/tools/knitting-size-charts.astro",
    ]) {
      const source = read(path);
      assert.match(source, /enableRevealAnimations/, path);
      assert.match(source, /data-animate-details/, path);
    }

    const abbreviationPage = read(
      "src/pages/tools/knitting-abbreviations.astro",
    );
    assert.match(
      abbreviationPage,
      /searchInput\?\.addEventListener\("input", applyFilters\)/,
    );
    assert.match(
      abbreviationPage,
      /button\.addEventListener\("click", \(\) => \{[\s\S]*applyFilters\(\)/,
    );

    const responsiveTableControls = read(
      "src/scripts/responsiveTableControls.ts",
    );
    assert.match(responsiveTableControls, /data-mobile-table="cards"/);
    assert.match(responsiveTableControls, /cell\.dataset\.mobileLabel = label/);

    const sizeChartControls = read("src/scripts/sizeChartControls.ts");
    assert.match(sizeChartControls, /root\.dataset\.mobileSizeLabel/);
    assert.match(sizeChartControls, /selectSizeColumn\(table, 1\)/);

    const responsiveTablePages = [
      "src/pages/tools/needle-size-chart.astro",
      "src/pages/fi/tyokalut/puikkokoot.astro",
      "src/pages/sv/verktyg/stickstorlekar.astro",
      "src/pages/no/verktoy/pinnestorrelser.astro",
      "src/pages/fr/outils/tailles-aiguilles.astro",
      "src/pages/de/werkzeuge/nadelstaerken-tabelle.astro",
      "src/components/dutch-tools/DutchNeedleSizeChartPage.astro",
      "src/components/danish-tools/DanishNeedleSizeChartPage.astro",
      "src/components/japanese-tools/JapaneseNeedleSizeChartPage.astro",
    ];
    for (const path of responsiveTablePages) {
      assert.match(read(path), /data-mobile-table="cards"/, path);
    }

    const mobileSizeChartPages = [
      "src/pages/tools/knitting-size-charts.astro",
      "src/pages/fi/tyokalut/neulekokotaulukot.astro",
      "src/pages/sv/verktyg/storlekstabeller-stickning.astro",
      "src/pages/no/verktoy/storrelsestabeller-strikking.astro",
      "src/pages/fr/outils/tableaux-tailles-tricot.astro",
      "src/pages/de/werkzeuge/groessentabellen-stricken.astro",
      "src/components/dutch-tools/DutchKnittingSizeChartsPage.astro",
      "src/components/danish-tools/DanishKnittingSizeChartsPage.astro",
    ];
    for (const path of mobileSizeChartPages) {
      assert.match(read(path), /data-mobile-size-label=/, path);
    }
  });

  it("allows narrow size-chart measurement labels to wrap", () => {
    const globalCss = read("src/styles/global.css");
    const firstColumn = cssBlock(
      globalCss,
      "[data-size-chart] .size-table :is(th, td):first-child",
    );

    assert.match(firstColumn, /white-space:\s*normal\s*!important;/);
    assert.match(firstColumn, /overflow-wrap:\s*anywhere;/);
  });

  it("allows narrow size-chart values to wrap", () => {
    const globalCss = read("src/styles/global.css");
    const valueColumns = cssBlock(
      globalCss,
      "[data-size-chart] .size-table :is(th, td):not(:first-child)",
    );

    assert.match(valueColumns, /white-space:\s*normal\s*!important;/);
  });
});
