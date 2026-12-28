import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { parse } from "parse5";
import * as pricing from "../src/config/pricing.ts";

test("an unset or malformed campaign remains prelaunch", () => {
  for (const [start, end] of [
    [null, null],
    [1000, null],
    [null, 2000],
    [2000, 1000],
    [1000, 1000],
    [NaN, 2000],
  ]) {
    assert.equal(pricing.getLaunchPhase?.(1500, start, end), "prelaunch");
  }
});

test("campaign start is inclusive and end is exclusive", () => {
  for (const [now, expected] of [
    [999, "prelaunch"],
    [1000, "launch"],
    [1999, "launch"],
    [2000, "regular"],
    [2001, "regular"],
  ]) {
    assert.equal(pricing.getLaunchPhase?.(now, 1000, 2000), expected);
  }
});

test("visible and structured prices use the same campaign phase", () => {
  for (const [campaign, expectedPrice] of [
    ["prelaunch", "$9.99"],
    ["launch", "$9.99"],
    ["regular", "$14.99"],
  ]) {
    const phase = pricing.getPricePhase?.(campaign);
    assert.equal(pricing.getPrice(phase, "US"), expectedPrice);
    const offer = pricing
      .getStructuredOffers(phase)
      .find((item) => item.priceCurrency === "USD");
    assert.equal(`$${offer.price}`, expectedPrice);
  }
});

test("configured regional amounts survive campaign selection", () => {
  assert.equal(pricing.getPrice("launch", "BR"), "BRL 24.90");
  assert.equal(pricing.getPrice("permanent", "BR"), "BRL 32.90");
  assert.equal(pricing.getPrice("launch", "EU"), "€9.99");
  assert.equal(pricing.getPrice("permanent", "EU"), "€14.99");
});

test("the built page uses one shared price table for all Play regions", () => {
  const document = parse(
    readFileSync(new URL("../dist/index.html", import.meta.url), "utf8"),
  );
  function findPrice(node) {
    if (node.attrs?.some((attr) => attr.name === "data-current-price"))
      return node;
    return node.childNodes?.map(findPrice).find(Boolean);
  }
  const price = findPrice(document);
  assert.ok(price);
  assert.ok(price.attrs.some((attr) => attr.name === "data-regional-price"));
  assert.ok(
    !price.attrs.some((attr) =>
      /^data-\w+-(launch|permanent)$/.test(attr.name),
    ),
  );
  for (const phase of ["launch", "permanent"]) {
    const seen = new Set();
    for (const offer of pricing.getStructuredOffers(phase)) {
      for (const country of offer.eligibleRegion) {
        assert.match(country, /^[A-Z]{2}$/);
        assert.equal(seen.has(country), false, country);
        seen.add(country);
        const tier = pricing.getPricingTier(country);
        assert.notEqual(tier, pricing.FALLBACK_PRICING_TIER);
        const visible = pricing.getPrice(phase, tier);
        const prefix =
          { USD: "$", EUR: "€", GBP: "£" }[offer.priceCurrency] ??
          offer.priceCurrency + " ";
        assert.equal(visible, prefix + offer.price, country);
        assert.ok(Number(offer.price) > 0, country);
        const amounts = pricing.PRICING_TIERS[tier].amounts;
        assert.ok(Number(amounts.launch) < Number(amounts.permanent), country);
      }
    }
    assert.equal(seen.size, 174);
  }
});

test("built landing page renders the configured phase and matching structured prices", () => {
  const document = parse(
    readFileSync(new URL("../dist/index.html", import.meta.url), "utf8"),
  );
  const nodes = [];
  const visit = (node) => {
    nodes.push(node);
    node.childNodes?.forEach(visit);
  };
  visit(document);
  const attribute = (node, name) =>
    node.attrs?.find((item) => item.name === name)?.value;
  const visibleText = (node) => {
    if (
      attribute(node, "hidden") !== undefined ||
      ["script", "style"].includes(node.tagName)
    )
      return "";
    return node.value ?? node.childNodes?.map(visibleText).join(" ") ?? "";
  };
  const schema = nodes.find(
    (node) => attribute(node, "data-pricing-schema") !== undefined,
  );
  const renderedAtMs = Number(attribute(schema, "data-pricing-rendered-at"));
  assert.equal(attribute(schema, "data-launch-offers"), undefined);
  assert.equal(attribute(schema, "data-permanent-offers"), undefined);
  assert.ok(Number.isSafeInteger(renderedAtMs) && renderedAtMs > 0);
  const phase = pricing.getLaunchPhase(
    renderedAtMs,
    pricing.PRICING.launchStartMs,
    pricing.PRICING.launchEndMs,
  );
  assert.equal(attribute(schema, "data-pricing-schema"), phase);
  const pricePhase = pricing.getPricePhase(phase);
  const currentPrice = nodes.find(
    (node) => attribute(node, "data-current-price") !== undefined,
  );
  assert.equal(visibleText(currentPrice).trim(), pricing.getPrice(pricePhase));
  const data = JSON.parse(schema.childNodes[0].value);
  const app = data["@graph"].find(
    (item) => item["@type"] === "SoftwareApplication",
  );
  assert.deepEqual(app.offers, pricing.getStructuredOffers(pricePhase));
  const body = visibleText(document).replace(/\s+/g, " ");
  assert.doesNotMatch(
    body,
    /Fall 2026|Eleven languages|11 languages|Twelve languages|12 languages|price.*?later\./,
  );
  const languages = nodes.filter(
    (node) => node.tagName === "li" && attribute(node, "lang"),
  );
  assert.equal(languages.length, 14);
  assert.deepEqual(
    app.inLanguage,
    languages.map((node) => attribute(node, "lang")),
  );
  assert.match(body, /14 languages/);
  assert.match(body, /日本語/);
  assert.match(body, /한국어/);
  const plan = (id) =>
    visibleText(
      nodes.find((node) => attribute(node, "aria-labelledby") === id),
    ).replace(/\s+/g, " ");
  assert.match(plan("free-title"), /One active project/);
  assert.match(plan("free-title"), /minutes per row/);
  assert.match(plan("pro-title"), /Activity charts/);
  assert.doesNotMatch(
    plan("pro-title"),
    /pace over time|minutes per row|Paste a written instruction/i,
  );
  assert.match(
    body,
    /Google Play confirms your price and currency for your billing country/,
  );
  if (phase === "prelaunch") {
    assert.match(body, /The release date has not been announced yet/);
    assert.match(
      body,
      /Planned launch price .*? for one month from the public release/,
    );
  } else if (phase === "regular") {
    assert.doesNotMatch(body, /Launch price ends|Planned launch price/);
  }
});

test("Google Play spot follows the release phase in the page language", () => {
  const released =
    pricing.getLaunchPhase(
      Date.now(),
      pricing.PRICING.launchStartMs,
      pricing.PRICING.launchEndMs,
    ) !== "prelaunch";
  const pages = {
    en: {
      path: "../dist/tools/cast-on-calculator/index.html",
      coming: "Coming to Google Play",
    },
    fi: {
      path: "../dist/fi/tyokalut/silmukkalaskuri/index.html",
      coming: "Tulossa Google Playhin",
    },
  };
  for (const [lang, { path, coming }] of Object.entries(pages)) {
    const html = readFileSync(new URL(path, import.meta.url), "utf8");
    // Alatunniste ja laskimen jälkeinen kehotus: merkki ja lappu sivun kielellä
    const links = [
      ...html.matchAll(/<a\b[^>]*class="[^"]*play-link[^"]*"[^>]*>/g),
    ].map((match) => match[0]);
    const labels = [
      ...html.matchAll(/<span\b[^>]*class="[^"]*play-coming[^"]*"[^>]*>/g),
    ].map((match) => match[0]);
    assert.ok(links.length >= 2, `${lang}: badge in footer and app CTA`);
    assert.equal(labels.length, links.length, `${lang}: label for each badge`);
    for (const link of links) {
      assert.match(
        link,
        /play\.google\.com\/store\/apps\/details\?id=com\.finnvek\.knittools/,
      );
      assert.equal(/\shidden\b/.test(link), !released, `${lang}: badge state`);
    }
    for (const label of labels) {
      assert.equal(/\shidden\b/.test(label), released, `${lang}: label state`);
    }
    assert.match(html, new RegExp(coming));
    assert.match(
      html,
      new RegExp(`/images/badges/google-play-badge-${lang}\\.png`),
    );
    assert.doesNotMatch(
      html,
      new RegExp(`google-play-badge-(?!${lang}\\.png)[a-z]{2}\\.png`),
      `${lang}: no badge in another language`,
    );
  }
  const home = readFileSync(
    new URL("../dist/index.html", import.meta.url),
    "utf8",
  );
  assert.match(home, /class="[^"]*play-badge[^"]*hero-badge/);
  assert.match(home, /Coming to Google Play/);
});
