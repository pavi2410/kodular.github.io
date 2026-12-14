import test from "node:test";
import assert from "node:assert/strict";
import { FREE, PRO, MAX_VARIANTS, TOPUP_PACKS, PRICING_HREF, planHref } from "../src/data/plans.js";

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

test("features mirror My-Kodular tier-config gates", () => {
  assert.deepEqual(FREE.features, {
    hideAds: false,
    monetizationComponents: false,
    monetizationExtensions: false,
    planMode: false,
    topUps: false,
  });
  for (const plan of [PRO, ...MAX_VARIANTS]) {
    assert.equal(plan.features.hideAds, true);
  }
  assert.deepEqual(PRO.features, {
    hideAds: true,
    monetizationComponents: false,
    monetizationExtensions: false,
    planMode: false,
    topUps: true,
  });
  for (const plan of MAX_VARIANTS) {
    assert.deepEqual(plan.features, {
      hideAds: true,
      monetizationComponents: true,
      monetizationExtensions: true,
      planMode: true,
      topUps: true,
    });
    assert.deepEqual(plan.limits, { projects: "Unlimited", assets: "Unlimited", extensions: "Unlimited" });
    assert.equal(plan.backups, "every 1h, kept 30 days");
  }
  assert.equal(FREE.backups, "every 24h, kept 7 days");
  assert.equal(PRO.backups, "every 24h, kept 30 days");
  assert.equal(PRO.limits.projects, "Unlimited");
});

test("paid CTAs deep-link to My-Kodular premium with the plan preselected", () => {
  assert.equal(PRICING_HREF, "https://my.kodular.io/premium");
  assert.equal(planHref("pro"), "https://my.kodular.io/premium?plan=pro-yearly");
  assert.equal(planHref("max"), "https://my.kodular.io/premium?plan=max-yearly");
  assert.equal(planHref("pro", "monthly"), "https://my.kodular.io/premium?plan=pro-monthly");
});
