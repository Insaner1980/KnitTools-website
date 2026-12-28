import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { routes } from "../src/i18n/routes.ts";

const EXPECTED_LANGS = [
  "en",
  "fi",
  "de",
  "sv",
  "no",
  "fr",
  "nl",
  "da",
  "ja",
  "ko",
  "es",
  "it",
  "pt-BR",
  "pt",
];

async function getLanguageOptionBuilder() {
  try {
    const navigation = await import("../src/i18n/navigation.ts");
    assert.equal(
      typeof navigation.buildLanguageOptions,
      "function",
      "the production language-option builder must exist",
    );
    return navigation.buildLanguageOptions;
  } catch (error) {
    assert.fail(`the production language-option builder must load: ${error}`);
  }
}

function readBuiltPage(route) {
  const relativePath = route === "/" ? "index.html" : `${route}index.html`;
  return fs.readFileSync(path.join("dist", relativePath), "utf8");
}

function primaryNavigation(html) {
  const match = html.match(
    /<nav class="nav-links" id="primary-navigation"[^>]*>([\s\S]*?)<\/nav>/,
  );
  assert.ok(match, "built page must contain the primary navigation");
  return match[1];
}

function languageLinks(markup) {
  return [...markup.matchAll(/<a\b[^>]*data-language-option="([^"]+)"[^>]*>/g)];
}

test("article and tool mappings produce all fourteen same-content destinations", async () => {
  const buildLanguageOptions = await getLanguageOptionBuilder();
  const articleOptions = buildLanguageOptions(
    {
      en: "/articles/gauge-swatch-step-by-step/",
      fi: "/fi/artikkelit/mallitilkun-neulominen-vaiheittain/",
      de: "/de/artikel/maschenprobe-stricken-schritt-fuer-schritt/",
      sv: "/sv/artiklar/sticka-provlapp-steg-for-steg/",
      no: "/no/artikler/strikke-provelapp-steg-for-steg/",
      fr: "/fr/articles/tricoter-un-echantillon-etape-par-etape/",
      nl: "/nl/artikelen/proeflapje-breien-stap-voor-stap/",
      da: "/da/artikler/strikkeproeve-trin-for-trin/",
      ja: "/ja/articles/swatch-no-amikata/",
      ko: "/ko/articles/seuwachi-tteugi/",
      es: "/es/articulos/tejer-una-muestra/",
      it: "/it/articoli/fare-un-campione/",
      "pt-BR": "/pt-br/artigos/fazer-amostra-de-trico/",
      pt: "/pt/artigos/tricotar-uma-amostra/",
    },
    "fi",
  );
  const toolOptions = buildLanguageOptions(routes.tool.castOnCalculator, "de");

  assert.deepEqual(
    articleOptions.map(({ lang, href, current }) => ({ lang, href, current })),
    [
      {
        lang: "en",
        href: "/articles/gauge-swatch-step-by-step/",
        current: false,
      },
      {
        lang: "fi",
        href: "/fi/artikkelit/mallitilkun-neulominen-vaiheittain/",
        current: true,
      },
      {
        lang: "de",
        href: "/de/artikel/maschenprobe-stricken-schritt-fuer-schritt/",
        current: false,
      },
      {
        lang: "sv",
        href: "/sv/artiklar/sticka-provlapp-steg-for-steg/",
        current: false,
      },
      {
        lang: "no",
        href: "/no/artikler/strikke-provelapp-steg-for-steg/",
        current: false,
      },
      {
        lang: "fr",
        href: "/fr/articles/tricoter-un-echantillon-etape-par-etape/",
        current: false,
      },
      {
        lang: "nl",
        href: "/nl/artikelen/proeflapje-breien-stap-voor-stap/",
        current: false,
      },
      {
        lang: "da",
        href: "/da/artikler/strikkeproeve-trin-for-trin/",
        current: false,
      },
      { lang: "ja", href: "/ja/articles/swatch-no-amikata/", current: false },
      { lang: "ko", href: "/ko/articles/seuwachi-tteugi/", current: false },
      { lang: "es", href: "/es/articulos/tejer-una-muestra/", current: false },
      { lang: "it", href: "/it/articoli/fare-un-campione/", current: false },
      {
        lang: "pt-BR",
        href: "/pt-br/artigos/fazer-amostra-de-trico/",
        current: false,
      },
      { lang: "pt", href: "/pt/artigos/tricotar-uma-amostra/", current: false },
    ],
  );
  assert.equal(
    articleOptions.find(({ lang }) => lang === "de")?.href,
    "/de/artikel/maschenprobe-stricken-schritt-fuer-schritt/",
    "Finnish must switch directly to the German equivalent",
  );
  assert.deepEqual(
    toolOptions.map(({ lang }) => lang),
    EXPECTED_LANGS,
  );
  assert.equal(
    toolOptions.find(({ lang }) => lang === "fi")?.href,
    "/fi/tyokalut/silmukkalaskuri/",
  );
  assert.equal(toolOptions.filter(({ current }) => current).length, 1);
});

test("aliases, x-default, absolute same-site URLs, and unavailable options are normalized", async () => {
  const buildLanguageOptions = await getLanguageOptionBuilder();
  const options = buildLanguageOptions(
    {
      en: "https://knittoolsapp.com/articles/example/",
      no: "https://knittoolsapp.com/no/artikler/eksempel/",
      nb: "https://knittoolsapp.com/no/artikler/duplicate/",
      "x-default": "https://knittoolsapp.com/articles/example/",
    },
    "no",
  );

  assert.deepEqual(
    options.map(({ lang, htmlLang, href, current }) => ({
      lang,
      htmlLang,
      href,
      current,
    })),
    [
      {
        lang: "en",
        htmlLang: "en",
        href: "/articles/example/",
        current: false,
      },
      {
        lang: "no",
        htmlLang: "nb",
        href: "/no/artikler/eksempel/",
        current: true,
      },
    ],
  );
  assert.deepEqual(buildLanguageOptions(undefined, "en"), []);
  assert.deepEqual(
    buildLanguageOptions({ en: "/articles/example/" }, "en"),
    [],
  );
  assert.deepEqual(
    buildLanguageOptions(
      { en: "/articles/example/", fi: "/fi/artikkelit/esimerkki/" },
      "de",
    ),
    [],
    "a switcher without the rendered page's language cannot identify current state",
  );
});

test("built article navigation contains visible language links separate from head alternates", () => {
  const html = readBuiltPage("/articles/gauge-swatch-step-by-step/");
  const head = html.slice(0, html.indexOf("</head>"));
  const nav = primaryNavigation(html);
  const links = languageLinks(nav);

  assert.match(head, /<link rel="alternate" hreflang="fi"/);
  assert.match(nav, /data-language-switcher/);
  assert.equal(links.length, EXPECTED_LANGS.length);
  assert.deepEqual(
    links.map((match) => match[1]),
    EXPECTED_LANGS,
  );
  assert.match(
    nav,
    /href="\/fi\/artikkelit\/mallitilkun-neulominen-vaiheittain\/"/,
  );
  assert.equal((nav.match(/aria-current="page"/g) ?? []).length, 1);
  assert.match(nav, /data-language-option="en"[^>]*aria-current="page"/);
});

test("built tool, index, and category pages expose their mapped equivalents", () => {
  const toolNav = primaryNavigation(
    readBuiltPage("/fi/tyokalut/silmukkalaskuri/"),
  );
  const indexNav = primaryNavigation(readBuiltPage("/de/werkzeuge/"));
  const categoryNav = primaryNavigation(
    readBuiltPage("/sv/artiklar/kategori/stickfasthet-och-berakningar/"),
  );

  assert.equal(languageLinks(toolNav).length, EXPECTED_LANGS.length);
  assert.match(toolNav, /href="\/de\/werkzeuge\/maschenanschlag-rechner\/"/);
  assert.match(indexNav, /href="\/nl\/breitools\/"/);
  assert.match(
    categoryNav,
    /href="\/da\/artikler\/kategori\/strikkefasthed-og-beregninger\/"/,
  );
});

test("Norwegian markup uses the internal no option and Bokmal HTML semantics", () => {
  const html = readBuiltPage("/no/verktoy/oppleggskalkulator/");
  const nav = primaryNavigation(html);

  assert.match(html, /<html lang="nb">/);
  assert.equal(languageLinks(nav).length, EXPECTED_LANGS.length);
  assert.match(
    nav,
    /data-language-option="no"[^>]*lang="nb"[^>]*hreflang="nb"[^>]*aria-current="page"/,
  );
  assert.doesNotMatch(nav, /data-language-option="nb"/);
  assert.doesNotMatch(nav, /data-language-option="x-default"/);
});

test("every localized page links to the same content and uses its own Play badge", () => {
  const sitemap = fs.readFileSync(path.join("dist", "sitemap-0.xml"), "utf8");
  const urls = new Set(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
      ([, url]) => new URL(url).pathname,
    ),
  );
  const checked = new Set();
  const englishRoutes = [
    routes.toolsIndex.en,
    routes.articlesIndex.en,
    routes.tool.castOnCalculator.en,
    routes.tool.yarnEstimator.en,
    routes.tool.needleSizeChart.en,
    routes.tool.yarnWeightChart.en,
    routes.tool.knittingAbbreviations.en,
    routes.tool.knittingSizeCharts.en,
    routes.category["gauge-calculations"].en,
    routes.category.yarn.en,
    routes.category.needles.en,
    routes.category.techniques.en,
    routes.category["app-tools"].en,
    "/articles/what-is-gauge-in-knitting/",
    "/articles/how-to-measure-knitting-gauge/",
    "/articles/gauge-doesnt-match/",
    "/articles/gauge-swatch-step-by-step/",
    "/articles/how-many-stitches-to-cast-on/",
    "/articles/increase-decrease-evenly/",
    "/articles/best-yarn-for-beginners/",
    "/articles/how-much-yarn-do-i-need/",
    "/articles/how-to-read-yarn-label/",
    "/articles/yarn-for-sweater/",
    "/articles/yarn-for-blanket/",
    "/articles/how-to-substitute-yarn/",
    "/articles/yarn-weight-substitution/",
    "/articles/yarn-fibers-compared/",
    "/articles/identify-mystery-yarn/",
    "/articles/circular-vs-straight-vs-dpn/",
    "/articles/knitting-needle-materials/",
    "/articles/needle-size-for-beginners/",
    "/articles/knit-first-scarf/",
    "/articles/how-to-read-knitting-pattern/",
    "/articles/fix-dropped-stitches/",
    "/articles/why-knitting-curls/",
    "/articles/join-new-ball-of-yarn/",
    "/articles/knitting-pattern-repeats/",
    "/articles/knitting-pattern-sizes-and-fit/",
    "/articles/at-the-same-time-knitting/",
    "/articles/how-to-block-knitting/",
    "/articles/seam-knitted-pieces/",
    "/articles/pick-up-stitches/",
    "/articles/how-to-knit-hat/",
    "/articles/how-to-knit-socks/",
    "/articles/best-knitting-apps/",
    "/articles/track-rows-knitting/",
    "/articles/organize-knitting-projects/",
    "/articles/digital-vs-physical-row-counters/",
    "/articles/free-knitting-calculators/",
    "/articles/essential-knitting-tools/",
    "/articles/track-knitting-time/",
  ];
  for (const lang of EXPECTED_LANGS) {
    assert.ok(
      fs.existsSync(
        path.join("dist", "images", "badges", `google-play-badge-${lang}.png`),
      ),
      lang,
    );
  }
  for (const english of englishRoutes) {
    const links = languageLinks(primaryNavigation(readBuiltPage(english)));
    assert.deepEqual(
      links.map(([, lang]) => lang),
      EXPECTED_LANGS,
      english,
    );
    const targets = links.map(([link]) => link.match(/\bhref="([^"]+)"/)[1]);
    assert.equal(targets[0], english);
    for (const [i, route] of targets.entries()) {
      const lang = EXPECTED_LANGS[i];
      const htmlLang = lang === "no" ? "nb" : lang;
      assert.ok(urls.has(route), route);
      checked.add(route);
      const html = readBuiltPage(route);
      assert.ok(html.includes(`<html lang="${htmlLang}"`), route);
      const nav = languageLinks(primaryNavigation(html));
      assert.deepEqual(
        nav.map(([link, id]) => [
          id,
          link.match(/\bhref="([^"]+)"/)[1],
          link.includes('aria-current="page"'),
        ]),
        EXPECTED_LANGS.map((id, j) => [id, targets[j], id === lang]),
        route,
      );
      const badges = [
        ...html.matchAll(
          /<img [^>]*src="\/images\/badges\/google-play-badge-([^"]+)\.png"/g,
        ),
      ];
      assert.ok(badges.length > 0, route);
      for (const [, badge] of badges) assert.equal(badge, lang, route);
    }
  }
  assert.equal(checked.size, 714);
});

test("home and About stay English-only without an interactive switcher", () => {
  for (const route of ["/", "/about/"]) {
    const nav = primaryNavigation(readBuiltPage(route));
    assert.doesNotMatch(nav, /data-language-switcher/, route);
    assert.equal(languageLinks(nav).length, 0, route);
  }
});
