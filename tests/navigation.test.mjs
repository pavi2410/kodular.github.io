import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor } from "./helpers.mjs";

test("primary navigation exposes the five destinations", () => {
  const html = htmlFor("/pricing");
  for (const href of ["/ai", "/blocks", "/features", "/why-kodular", "/pricing"]) {
    assert.match(html, new RegExp(`href="${href}"`), `missing nav link ${href}`);
  }
  assert.match(html, /href="https:\/\/creator\.kodular\.io\/"/);
});

test("footer carries product, learn, company, and legal groups", () => {
  const html = htmlFor("/pricing");
  for (const label of ["Product", "Learn", "Company", "Legal"]) {
    assert.match(html, new RegExp(label), `missing footer group ${label}`);
  }
});
