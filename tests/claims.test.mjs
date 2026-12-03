import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

const ROUTES = ["/", "/ai", "/blocks", "/features", "/pricing", "/why-kodular"];

test("retired and risky copy never ships", () => {
  for (const route of ROUTES) {
    const html = htmlFor(route);
    const text = textOf(html);
    assert.doesNotMatch(text, /5MB/, `${route} mentions 5MB`);
    assert.doesNotMatch(text, /€15/, `${route} mentions €15`);
    assert.doesNotMatch(text, /iOS/, `${route} mentions iOS`);
    assert.doesNotMatch(html, /max5k|max10k/, `${route} leaks an internal tier key`);
    assert.doesNotMatch(text, /SDK \d|25\.5\.0|13\.7\.1|6\.22\.1/, `${route} cites an SDK version`);
  }
});

test("required capability claims are present", () => {
  const home = htmlFor("/");
  assert.match(home, /10MB/);
  assert.match(home, /native Android/);
  assert.match(home, /44 advertising components/);
  assert.match(home, /nine ad networks/);
});
