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

test("new recordings and screenshots are included in the built site", () => {
  for (const [route, example] of [
    ["/", "connect-timer.webm"],
    ["/blocks", "event.webm"],
    ["/ai", "review-changes.webm"],
    ["/features", "designer.webp"],
  ]) {
    const html = htmlFor(route);
    assert.ok(html.includes(example), `missing ${example} on ${route}`);
    const assets = html.matchAll(/(?:poster|src|srcset|href)="(\/creator\/[^"]+|\/videos\/posters\/[^"]+)"/gi);
    for (const [, path] of assets) {
      assert.ok(existsSync(`dist${path}`), `missing ${path} referenced by ${route}`);
    }
  }
});
