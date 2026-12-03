import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { htmlFor } from "./helpers.mjs";

test("home and AI pages render a lazy, muted video with no autoplay attribute", () => {
  for (const route of ["/", "/ai"]) {
    const html = htmlFor(route);
    const video = html.match(/<video[^>]*>/)?.[0] ?? "";
    assert.match(video, /muted/);
    assert.match(video, /loop/);
    assert.match(video, /playsinline/);
    assert.match(video, /preload="none"/);
    assert.match(video, /poster="/);
    assert.doesNotMatch(video, /autoplay/);
  }
});

test("reduced motion is checked before playback", () => {
  const html = htmlFor("/");
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /\.play\(\)/);
});

test("poster assets referenced by the pages exist", () => {
  const html = htmlFor("/");
  const posters = [...html.matchAll(/poster="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(posters.length >= 1, true);
  for (const poster of posters) {
    const path = poster.startsWith("/") ? `public${poster}` : `public/${poster}`;
    assert.equal(existsSync(path), true, `missing poster ${path}`);
  }
});
