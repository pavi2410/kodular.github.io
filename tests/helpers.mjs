import { readFileSync } from "node:fs";

export function htmlFor(route) {
  const file = route === "/" ? "dist/index.html" : `dist${route}/index.html`;
  return readFileSync(file, "utf8");
}

export function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
