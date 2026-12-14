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

test("paid CTAs deep-link to My-Kodular with the plan preselected", () => {
  const page = html();
  assert.match(page, /href="https:\/\/my\.kodular\.io\/premium\?plan=pro-yearly"[^>]*data-plan-link="pro"[^>]*data-plan-cycle="yearly"/);
  assert.match(page, /href="https:\/\/my\.kodular\.io\/premium\?plan=max-yearly"[^>]*data-plan-link="max"[^>]*data-plan-cycle="yearly"/);
  assert.match(page, /href="https:\/\/my\.kodular\.io\/premium"/);
  assert.doesNotMatch(page, /href="https:\/\/creator\.kodular\.io\/\?plan=/);
  assert.match(page, /data-plan-cycle-sync/);
});

test("legacy premium note is gone from pricing", () => {
  const page = text();
  assert.doesNotMatch(page, /grandfathered|compare benefits in My Kodular/i);
});

test("asset limit and retired copy are correct", () => {
  assert.match(text(), /10MB/);
  assert.doesNotMatch(text(), /5MB|€15/);
  assert.doesNotMatch(html(), /max5k|max10k/);
});

test("comparison table mirrors My Kodular rows in order", () => {
  const page = html();
  const section = page.slice(page.indexOf("Compare plans"));
  const labels = [
    "Kodular AI Credits",
    "Kodular AI Credit Top Ups",
    "Kodular AI Plan Mode",
    "Number of projects",
    "Total asset size",
    "Number of extensions per project",
    "Monetization components",
    "Monetization extensions",
    "Ads while building",
    "Screen backups",
  ];
  let last = -1;
  for (const label of labels) {
    const at = section.indexOf(label);
    assert.ok(at > last, `${label} missing or out of order (at ${at}, prev ${last})`);
    last = at;
  }
  const groups = ["Kodular AI", "Project limits", "Monetization", "Development"];
  last = -1;
  for (const group of groups) {
    const at = section.indexOf(group);
    assert.ok(at > last, `${group} missing or out of order`);
    last = at;
  }
  // My-Kodular renders "Allowed" for enabled monetization extensions.
  assert.match(section, /Allowed/);
  // Credits row keeps the message-estimate tooltips.
  for (const tip of ["Approx. 35 messages per month", "Approx. 160 messages per month", "640", "1,600", "3,200"]) {
    assert.ok(section.includes(tip), `missing ${tip}`);
  }
});

test("top-ups and comparison groups are present", () => {
  const page = text();
  for (const item of ["€5.99", "€9.99", "€19.99", "€34.99", "Kodular AI", "Project limits", "Monetization", "Development"]) {
    assert.match(page, new RegExp(item.replace(".", "\\.")), `missing ${item}`);
  }
});
