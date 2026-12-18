import test from "node:test";
import assert from "node:assert/strict";
import { htmlFor, textOf } from "./helpers.mjs";

test("hero leads with the app outcome, methods second", () => {
  const html = htmlFor("/");
  const text = textOf(html);
  assert.match(text, /native Android app/);
  assert.match(text, /Build your Android app\./);
  assert.match(text, /publish to Google Play/);
  assert.match(text, /Start building free/);
  assert.doesNotMatch(text, /Build it with blocks\. Or just ask\./);
  assert.doesNotMatch(text, /Blocks or AI\. Same app\./);
  assert.equal((html.match(/href="https:\/\/creator\.kodular\.io\/"/g) || []).length >= 2, true);
});

test("proof strip sits directly under the hero, figures appear once", () => {
  const text = textOf(htmlFor("/"));
  const stripAt = text.indexOf("2.2M+");
  const journeyAt = text.indexOf("Design your first screen");
  assert.equal(stripAt > -1, true, "proof figures missing");
  assert.equal(journeyAt > -1, true, "journey heading missing");
  assert.equal(stripAt < journeyAt, true, "proof strip must precede the how-it-works journey");
  assert.equal(text.split("5.2M+").length - 1, 1, "apps-created figure duplicated");
});

test("journey puts screen design before block logic and keeps both demo videos", () => {
  const html = htmlFor("/");
  const text = textOf(html);
  assert.match(text, /Design your first screen/);
  assert.match(text, /Connect the blocks/);
  assert.equal(text.indexOf("Design your first screen") < text.indexOf("Connect the blocks"), true);
  assert.match(html, /prompt-to-screen/);
  assert.match(html, /connect-timer\.webm/);
});

test("journey ends with a visual Publish step after phone testing", () => {
  const html = htmlFor("/");
  const text = textOf(html);
  assert.match(text, /Test on your phone/);
  assert.match(text, /Publish to Google Play/);
  assert.equal(text.indexOf("Test on your phone") < text.indexOf("Publish to Google Play"), true);
  assert.match(html, /creator_apk_build_light\.png/);
  assert.match(html, /live-debug/);
});

test("both hero views show the same timer project", () => {
  const html = htmlFor("/");
  assert.match(html, /<img[^>]+src="\/creator\/focus-flow\/review-changes.webp"/);
  assert.match(html, /<img[^>]+src="\/creator\/focus-flow\/connect-timer.webp"/);
});

test("app gallery pairs each Designer screenshot with an on-demand recording", () => {
  const html = htmlFor("/");
  const text = textOf(html);
  assert.match(text, /Apps built in Kodular/);
  for (const [app, title] of [["music", "Music player"], ["expense", "Expense tracker"], ["event", "Event check-in"]]) {
    const card = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/g)?.find(c => c.includes(`${app}-mobile.webp`));
    assert.ok(card, `missing ${app} preview`);
    assert.ok(textOf(card).includes(title));
    assert.match(card, /<dialog /);
    for (const suffix of ["-designer.webp", "-poster.webp", ".mp4", ".webm"]) {
      assert.ok(card.includes(`/creator/showcase/${app}${suffix}`), `missing ${app}${suffix}`);
    }
  }
});

test("deep dives follow the journey and gallery, outcome before method", () => {
  const text = textOf(htmlFor("/"));
  const publishAt = text.indexOf("Publish to Google Play");
  const galleryAt = text.indexOf("Apps built in Kodular");
  const monetizeAt = text.indexOf("Earn from your app");
  const plansAt = text.indexOf("Plans and pricing");
  assert.equal(publishAt > -1 && publishAt < galleryAt, true, "gallery must follow Publish");
  assert.equal(galleryAt < monetizeAt, true, "Monetize must follow the gallery");
  assert.equal(monetizeAt < plansAt, true, "Pricing teaser must follow Monetize");
});

test("capability numbers are present", () => {
  const text = textOf(htmlFor("/"));
  for (const claim of ["200+ components", "174 blocks", "1,000+ functions", "700+", "44 advertising components", "ten ad networks"]) {
    assert.match(text, new RegExp(claim.replace("+", "\\+")), `missing ${claim}`);
  }
});

test("proof reuses the about-page figures", () => {
  const text = textOf(htmlFor("/"));
  for (const claim of ["2.2M+", "5.2M+", "1.4M+", "200+ countries"]) {
    assert.match(text, new RegExp(claim.replace("+", "\\+")), `missing ${claim}`);
  }
});

test("home has six FAQ items", () => {
  assert.equal((htmlFor("/").match(/faq-item border-b/g) || []).length, 6);
});

test("home does not leak retired copy", () => {
  const html = htmlFor("/");
  assert.doesNotMatch(textOf(html), /5MB|€15|iOS/);
  assert.doesNotMatch(html, /max5k|max10k/);
});

test("the homepage compares plans with both billing options and direct links", () => {
  const html = htmlFor("/");
  const pricing = html.match(/<section id="plans"[\s\S]*?<\/section>/)?.[0];
  assert.ok(pricing, "missing plan comparison");
  const text = textOf(pricing);
  for (const label of ["Free", "Pro", "Max", "Billed yearly", "€3.99", "€4.99", "€9.99", "€11.99", "€47.88", "€119.88"]) {
    assert.ok(text.includes(label), `missing ${label}`);
  }
  assert.match(pricing, /name="billing" value="yearly"[^>]*checked/);
  for (const cycle of ["yearly", "monthly"]) {
    for (const plan of ["pro", "max"]) {
      assert.ok(pricing.includes(`data-cycle="${cycle}" href="https://my.kodular.io/premium?plan=${plan}-${cycle}"`));
    }
  }
  assert.match(pricing, /href="\/pricing"/);
});
