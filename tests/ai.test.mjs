import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("AI page states the promise and modes", () => {
  const text = textOf(htmlFor("/ai"));
  assert.match(text, /Describe the app\. Kodular builds it\./);
  for (const claim of ["Advise", "Edit", "Plan", "23 tools", "Plan Mode", "5 screens"]) {
    assert.match(text, new RegExp(claim), `missing ${claim}`);
  }
});

test("AI page explains chat-to-blocks", () => {
  const text = textOf(htmlFor("/ai"));
  assert.match(text, /drag/i);
  assert.match(text, /canvas/i);
  assert.match(text, /Blocks/);
  assert.match(text, /formatted YAIL/i);
});

test("AI credits are listed", () => {
  const text = textOf(htmlFor("/ai"));
  for (const claim of ["100", "500", "2,000", "5,000", "10,000"]) {
    assert.match(text, new RegExp(claim), `missing credit ${claim}`);
  }
});

test("AI CTA enters Creator", () => {
  assert.match(htmlFor("/ai"), /href="https:\/\/creator\.kodular\.io\/"/);
});
