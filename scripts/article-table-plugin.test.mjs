import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  articleTablePlugin,
  statusCellChildren,
} from "../src/lib/articleTablePlugin.mjs";

const text = (value) => ({ type: "text", value });
const pillOf = (children) => children?.[0]?.properties?.className;

describe("article table plugin", () => {
  it("turns a leading status word into a pill and puts the rest below", () => {
    const children = statusCellChildren([text("Yes, with reading line")]);
    assert.deepEqual(pillOf(children), ["status-pill", "is-yes"]);
    assert.equal(children[0].children[0].value, "Yes");
    assert.deepEqual(children[1].properties.className, ["status-note"]);
    assert.equal(children[1].children[0].value, "with reading line");
  });

  it("maps each status word to its kind", () => {
    assert.deepEqual(pillOf(statusCellChildren([text("Free")])), [
      "plan-badge",
      "is-free",
    ]);
    assert.deepEqual(pillOf(statusCellChildren([text("Pro")])), [
      "plan-badge",
      "is-pro",
    ]);
    assert.deepEqual(pillOf(statusCellChildren([text("Paid, on iOS")])), [
      "status-pill",
      "is-paid",
    ]);
    assert.deepEqual(pillOf(statusCellChildren([text("No")])), [
      "status-pill",
      "is-no",
    ]);
    assert.deepEqual(pillOf(statusCellChildren([text("Not listed")])), [
      "status-pill",
      "is-unknown",
    ]);
  });

  it("leaves ordinary words and rich cells alone", () => {
    assert.equal(statusCellChildren([text("Nothing")]), null);
    assert.equal(statusCellChildren([text("Professional")]), null);
    assert.equal(statusCellChildren([text("Free with ads")]), null);
    assert.equal(statusCellChildren([text("Noted")]), null);
    assert.equal(
      statusCellChildren([
        { type: "element", tagName: "a", properties: {}, children: [] },
      ]),
      null,
    );
  });

  it("wraps every top-level table in a card and scroller", () => {
    const table = { type: "element", tagName: "table", children: [] };
    const root = { type: "root", children: [table] };
    const ctx = {
      setField(node, field, value) {
        node[field] = value;
      },
    };
    articleTablePlugin.after(root, ctx);
    const card = root.children[0];
    assert.deepEqual(card.properties.className, ["article-table-card"]);
    assert.deepEqual(card.children[0].properties.className, [
      "article-table-scroll",
    ]);
    assert.equal(card.children[0].children[0], table);
  });
});
