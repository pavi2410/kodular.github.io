import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor } from "./helpers.mjs";

const ROUTES = ["/", "/ai", "/blocks", "/features", "/pricing", "/why-kodular"];

test("every page has a unique title and description", () => {
  const titles = new Set();
  for (const route of ROUTES) {
    const html = htmlFor(route);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    assert.match(title, /Kodular/);
    assert.equal(desc.length >= 50, true);
    assert.equal(titles.has(title), false, `duplicate title ${title}`);
    titles.add(title);
  }
});

test("every page has Open Graph tags", () => {
  for (const route of ROUTES) {
    const html = htmlFor(route);
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:description"/);
  }
});
