import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("blocks page leads with visible logic", () => {
  const text = textOf(htmlFor("/blocks"));
  assert.match(text, /Logic you can see\./);
  for (const claim of ["200+ palette components", "20 categories", "174 built-in block definitions", "1,000+ component methods", "700+ events", "18 builder languages"]) {
    assert.match(text, new RegExp(claim.replace(/\+/g, "\\+")), `missing ${claim}`);
  }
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
