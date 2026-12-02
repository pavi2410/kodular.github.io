import test from "node:test";
import assert from "node:assert/strict";
import { FREE, PRO, MAX_VARIANTS, TOPUP_PACKS, PRICING_HREF } from "../src/data/plans.js";

test("free plan mirrors tier-config", () => {
  assert.equal(FREE.credits, 100);
  assert.deepEqual(FREE.limits, { projects: "10", assets: "10MB", extensions: "5" });
  assert.equal(FREE.price.monthly, "0");
});

test("pro prices are exact, not derived", () => {
  assert.deepEqual(PRO.price, {
    monthly: "4.99",
    yearlyPerMonth: "3.99",
    yearlyTotal: "47.88",
    yearlyHook: "20% off",
  });
  assert.equal(PRO.credits, 500);
});

test("max variants carry the configured charges", () => {
  assert.deepEqual(
    MAX_VARIANTS.map((v) => [v.key, v.credits, v.price.monthly, v.price.yearlyPerMonth, v.price.yearlyTotal]),
    [
      ["max", 2000, "11.99", "9.99", "119.88"],
      ["max5k", 5000, "26.99", "22.49", "269.90"],
      ["max10k", 10000, "47.99", "39.99", "479.90"],
    ],
  );
});

test("top-up packs are exact", () => {
  assert.deepEqual(TOPUP_PACKS, [
    { credits: 500, price: "5.99" },
    { credits: 1000, price: "9.99" },
    { credits: 2500, price: "19.99" },
    { credits: 5000, price: "34.99" },
  ]);
});

test("paid CTA target has no plan query", () => {
  assert.equal(PRICING_HREF, "https://my.kodular.io/premium");
});
