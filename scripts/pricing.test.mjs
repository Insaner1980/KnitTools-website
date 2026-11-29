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
    /Fall 2026|Eleven languages|11 languages|price.*?later\./,
  );
  // Etusivun hoito-ohjelappu kertoo kielimäärän numerolla
  assert.match(body, /Twelve languages|12 languages/);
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

test("Google Play badges are visible in the page language", () => {
  const pages = {
    en: "../dist/tools/cast-on-calculator/index.html",
    fi: "../dist/fi/tyokalut/silmukkalaskuri/index.html",
  };
  for (const [lang, path] of Object.entries(pages)) {
    const html = readFileSync(new URL(path, import.meta.url), "utf8");
    // Alatunniste ja laskimen jälkeinen kehotus: merkki sivun kielellä
    const badges = [
      ...html.matchAll(/<a\b[^>]*class="[^"]*play-badge[^"]*"[^>]*>/g),
    ].map((match) => match[0]);
    assert.ok(badges.length >= 2, `${lang}: badge in footer and app CTA`);
    for (const badge of badges) {
      assert.match(
        badge,
        /play\.google\.com\/store\/apps\/details\?id=com\.finnvek\.knittools/,
      );
      assert.doesNotMatch(badge, /\shidden\b/, `${lang}: badge is visible`);
    }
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
  assert.doesNotMatch(home, /Coming to Google Play/);
});
