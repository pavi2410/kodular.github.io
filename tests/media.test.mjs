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

test("inline videos have a single in-frame playback toggle with no caption or external toolbar", () => {
  for (const route of ["/", "/ai", "/blocks"]) {
    const html = htmlFor(route);
    const demos = html.match(/<div data-demo\b[^>]*>[\s\S]*?<\/div>/g) ?? [];
    assert.ok(demos.length > 0, `missing demos on ${route}`);
    for (const demo of demos) {
      assert.match(demo, /<video[^>]+aria-label="[^"]+"/);
      assert.equal((demo.match(/<button\b/g) ?? []).length, 1);
      assert.match(demo, /data-play-demo/);
      assert.doesNotMatch(demo, /<figcaption|data-expand-demo|fullscreen/i);
    }
  }
});

test("the footer credits the Android name and logo and links the robot license where used", () => {
  for (const route of ["/", "/ai", "/pricing", "/features", "/blocks"]) {
    const footer = htmlFor(route).match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer?.includes("Android and the Android logo are trademarks of Google LLC."), route);
    if (route === "/") assert.ok(footer.includes("https://creativecommons.org/licenses/by/3.0/"));
  }
});
