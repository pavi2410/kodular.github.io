import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { htmlFor, textOf } from "./helpers.mjs";

const SCREENSHOTS = [
  "creator/focus-flow/designer.webp",
  "creator/focus-flow/designer-mobile.webp",
  "videos/posters/features-build.jpg",
  "videos/posters/features-build-m.jpg",
  "images/creator/real/hero-store-designer.jpg",
  "images/creator/real/hero-store-designer-m.jpg",
  "videos/posters/debug-test.jpg",
  "videos/posters/debug-test-m.jpg",
  "images/creator/creator_apk_build_light.png",
];

test("features page tours the platform by job, screenshot-led", () => {
  const html = htmlFor("/features");
  const text = textOf(html);
  for (const heading of [
    /A complete app platform/,
    /Build it two ways/,
    /Test it live/,
    /Ship it/,
    /Earn with Max/,
    /Start free, scale when you ship/,
  ]) {
    assert.match(text, heading, `missing heading ${heading}`);
  }
  for (const shot of SCREENSHOTS) {
    assert.match(html, new RegExp(shot.replace(/\//g, "\\/")), `missing screenshot ${shot}`);
  }
  for (const file of SCREENSHOTS) {
    assert.equal(existsSync(`public/${file}`), true, `missing asset ${file}`);
  }
});

test("features screenshots carry meaningful alt text and dimensions", () => {
  const html = htmlFor("/features");
  const images = (html.match(/<img[^>]*>/g) || []).filter((img) =>
    /creator\/(real|focus-flow|creator_apk_build_light)|videos\/posters/.test(img),
  );
  assert.equal(images.length >= 5, true, "expected at least five screenshots");
  for (const img of images) {
    assert.match(img, /alt="[^"]{20,}"/, `meaningless alt: ${img}`);
    assert.match(img, /width="\d+"/, `missing width: ${img}`);
    assert.match(img, /height="\d+"/, `missing height: ${img}`);
  }
  const lazy = html.match(/loading="lazy"/g) || [];
  assert.equal(lazy.length >= 4, true, "below-fold screenshots should load lazily");
});

test("features page carries the build, test, and ship capability claims", () => {
  const text = textOf(htmlFor("/features"));
  assert.match(text, /Kodular AI/);
  assert.match(text, /Advise/);
  assert.match(text, /review/i);
  assert.match(text, /174/);
  assert.match(text, /200\+/);
  assert.match(text, /1,000\+/);
  assert.match(text, /700\+/);
  assert.match(text, /18 builder languages/);
  assert.match(text, /Companion/);
  assert.match(text, /live variables/i);
  assert.match(text, /Android App Bundle/);
  assert.match(text, /Google Play/);
  assert.match(text, /back up automatically/i);
  assert.match(text, /\.aia/);
  assert.match(text, /\.ais/);
});

test("features page carries the monetization depth, networks listed separately", () => {
  const text = textOf(htmlFor("/features"));
  assert.match(text, /44 advertising components/);
  assert.match(text, /ten ad networks/);
  for (const network of [
    "Google AdMob",
    "Google Ad Manager",
    "AppLovin",
    "Meta Audience Network",
    "Unity Ads",
    "Tapjoy",
    "Start.io",
    "Pangle",
    "Yandex Mobile Ads",
    "Torox",
  ]) {
    assert.match(text, new RegExp(network.replace(/\./g, "\\.")), `missing network ${network}`);
  }
  assert.match(text, /revenue events/i);
  assert.match(text, /SSV/);
  assert.match(text, /included with Max/i);
  assert.match(text, /no separate activation fee/i);
  assert.match(text, /Legacy Premium/);
});

test("features pricing band shows from-prices and credit equivalents", () => {
  const text = textOf(htmlFor("/features"));
  assert.match(text, /from €3\.99/);
  assert.match(text, /€9\.99/);
  assert.doesNotMatch(text, /from €9\.99/);
  assert.match(text, /billed yearly/i);
  assert.match(text, /100 credits \/ month/);
  assert.match(text, /Approx\. 35 messages per month/);
  assert.match(text, /500 credits \/ month/);
  assert.match(text, /Approx\. 160 messages per month/);
  assert.match(text, /2,000 credits \/ month/);
  assert.match(text, /Approx\. 640 messages per month/);
  assert.doesNotMatch(text, /≈ \d/);
});

test("features sections link to their pages", () => {
  const html = htmlFor("/features");
  for (const href of ["/ai", "/blocks", "/pricing"]) {
    assert.match(html, new RegExp(`href="${href}"`), `missing ${href}`);
  }
  assert.match(html, /href="https:\/\/creator\.kodular\.io\/"/, "missing Creator CTA");
});

test("features page keeps retired copy out", () => {
  const text = textOf(htmlFor("/features"));
  assert.doesNotMatch(text, /YAIL/);
});
