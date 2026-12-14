import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor } from "./helpers.mjs";

test("primary navigation exposes the five destinations", () => {
  const html = htmlFor("/pricing");
  for (const href of ["/ai", "/blocks", "/features", "/why-kodular", "/pricing"]) {
    assert.match(html, new RegExp(`href="${href}"`), `missing nav link ${href}`);
  }
  assert.match(html, /href="https:\/\/creator\.kodular\.io\/"/);
});

test("navbar marks the current page active", () => {
  for (const route of ["/ai", "/blocks", "/features", "/why-kodular", "/pricing"]) {
    const html = htmlFor(route);
    assert.match(
      html,
      new RegExp(`href="${route}" aria-current="page"`),
      `${route} should mark itself current in the navbar`,
    );
    for (const other of ["/ai", "/blocks", "/features", "/why-kodular", "/pricing"]) {
      if (other !== route) {
        assert.doesNotMatch(
          html,
          new RegExp(`href="${other}" aria-current="page"`),
          `${route} must not mark ${other} current`,
        );
      }
    }
  }
  assert.doesNotMatch(htmlFor("/"), /aria-current="page"/, "home has no nav destination to mark");
});

test("footer carries product, learn, company, and legal groups", () => {
  const html = htmlFor("/pricing");
  for (const label of ["Product", "Learn", "Company", "Legal"]) {
    assert.match(html, new RegExp(label), `missing footer group ${label}`);
  }
});
