import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("blocks page leads with visible logic", () => {
  const text = textOf(htmlFor("/blocks"));
  assert.match(text, /Logic you can see\./);
  for (const claim of ["200+ components", "20 categories", "174 blocks", "1,000+ functions", "700+ events", "18 builder languages"]) {
    assert.match(text, new RegExp(claim.replace(/\+/g, "\\+")), `missing ${claim}`);
  }
});

test("toolkit stats lead with properties, then components and blocks", () => {
  const text = textOf(htmlFor("/blocks"));
  const section = text.slice(text.indexOf("A complete visual toolkit."));
  const at = (s) => section.indexOf(s);
  assert.ok(at("1,200+ properties") > -1, "missing properties stat");
  assert.ok(at("1,200+ properties") < at("200+ components"), "properties must precede components");
  assert.ok(at("200+ components") < at("174 blocks"), "components must precede blocks");
  assert.ok(at("1,000+ functions") > at("174 blocks"), "functions stay last");
});

test("blocks page covers import/export and extensions", () => {
  const text = textOf(htmlFor("/blocks"));
  for (const claim of [".aia", ".ais", "extensions", "Companion"]) {
    assert.match(text, new RegExp(claim.replace(".", "\\.")), `missing ${claim}`);
  }
});

test("blocks page cross-links the AI path", () => {
  assert.match(htmlFor("/blocks"), /href="\/ai"/);
});
