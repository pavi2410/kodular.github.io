import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor } from "./helpers.mjs";

const ROUTES = ["/", "/ai", "/blocks", "/features", "/pricing", "/why-kodular"];

test("one h1, language, alt text, and no empty links", () => {
  for (const route of ROUTES) {
    const html = htmlFor(route);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route} h1 count`);
    assert.match(html, /<html[^>]*lang="en"/);
    for (const img of html.match(/<img[^>]*>/g) || []) {
      assert.match(img, /alt="/, `${route} img missing alt: ${img}`);
    }
    for (const anchor of html.match(/<a[^>]*>[\s\S]*?<\/a>/g) || []) {
      const hasText = anchor.replace(/<[^>]+>/g, "").trim().length > 0;
      const hasLabel = /aria-label="/.test(anchor);
      const hasImgAlt = /<img[^>]+alt="[^"]+"/.test(anchor);
      assert.equal(hasText || hasLabel || hasImgAlt, true, `${route} empty anchor`);
    }
  }
});
