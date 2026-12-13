import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("why page states the no-dead-ends position", () => {
  const text = textOf(htmlFor("/why-kodular"));
  assert.match(text, /Two ways to build\. One project\. No dead ends\./);
  assert.match(text, /native Android/);
});

test("comparison rows carry a verified date", () => {
  const text = textOf(htmlFor("/why-kodular"));
  assert.match(text, /as of/i);
  assert.match(text, /2026-12-13/);
});

test("comparison covers the buying criteria", () => {
  const text = textOf(htmlFor("/why-kodular"));
  for (const row of ["Visual blocks", "AI edits the real project", "Extensions", "Monetization", "Free tier", "Live testing", "Publishing"]) {
    assert.match(text, new RegExp(row, "i"), `missing row ${row}`);
  }
  assert.match(text, /Manus/, "missing Manus column");
});
