import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

const html = () => htmlFor("/pricing");
const text = () => textOf(html());

test("all monthly and yearly prices are rendered", () => {
  for (const price of ["€0", "€4.99", "€3.99", "€47.88", "€11.99", "€9.99", "€119.88", "€26.99", "€22.49", "€269.90", "€47.99", "€39.99", "€479.90"]) {
    assert.match(text(), new RegExp(price.replace(".", "\\.")), `missing ${price}`);
  }
});

test("defaults are yearly and 2,000 credits", () => {
  const page = html();
  assert.match(page, /id="billing-yearly"[^>]*checked/);
  assert.match(page, /id="max-2k"[^>]*checked/);
});

test("paid CTAs point at the premium route without query state", () => {
  const page = html();
  const matches = page.match(/https:\/\/my\.kodular\.io\/premium[^"]*/g) || [];
  assert.equal(matches.length >= 3, true);
  assert.equal(matches.every((href) => href === "https://my.kodular.io/premium"), true);
});

test("legacy is a note, not a purchasable card", () => {
  const page = text();
  assert.match(page, /legacy/i);
  assert.equal((page.match(/Premium/g) || []).length, 1);
});

test("asset limit and retired copy are correct", () => {
  assert.match(text(), /10MB/);
  assert.doesNotMatch(text(), /5MB|€15/);
  assert.doesNotMatch(html(), /max5k|max10k/);
});

test("top-ups and comparison groups are present", () => {
  const page = text();
  for (const item of ["€5.99", "€9.99", "€19.99", "€34.99", "Kodular AI", "Project limits", "Monetization", "Development"]) {
    assert.match(page, new RegExp(item.replace(".", "\\.")), `missing ${item}`);
  }
});
