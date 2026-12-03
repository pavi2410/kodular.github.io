import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("features page groups the platform by job", () => {
  const text = textOf(htmlFor("/features"));
  for (const heading of ["Build", "Test", "Ship", "Earn", "Plans"]) {
    assert.match(text, new RegExp(heading), `missing group ${heading}`);
  }
});

test("features page carries the monetization depth", () => {
  const text = textOf(htmlFor("/features"));
  assert.match(text, /44 advertising components/);
  assert.match(text, /nine networks/);
  assert.match(text, /revenue events/i);
  assert.match(text, /SSV/);
});

test("features cards link to their pages", () => {
  const html = htmlFor("/features");
  for (const href of ["/ai", "/blocks", "/pricing"]) {
    assert.match(html, new RegExp(`href="${href}"`), `missing ${href}`);
  }
});
