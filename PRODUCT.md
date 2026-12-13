# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Block-first creators.** Students, educators, hobbyists, extension users, and people monetizing Android apps. They know or want the visual block editor, value full control, and may be skeptical of AI.
- **AI-first newcomers.** Founders, small-business owners, and non-technical builders who want to describe an app and get a real project. They need speed, proof, and an editable escape hatch.
- **Existing Kodular creators and community members.** They already use the product and need the site to reflect the current platform and plans.

The primary conversion is a free Creator account.

## Product Purpose

Kodular is a native Android app builder with a visual block editor and an AI agent in the same project. The marketing site explains both paths, proves that AI edits real components, properties, and blocks, and moves visitors to create a free account.

## Positioning

Kodular is the native Android app builder where AI gets you started and visual blocks help you finish: prompt a screen, then open the blocks and see exactly what the AI did, in one editable project ready to test live and publish to Google Play.

## Operating Context

- Public marketing site at `kodular.io`; product entry at `creator.kodular.io`; account and billing at `my.kodular.io`.
- Static Astro 5 + Tailwind 4 site deployed through the existing GitHub Pages workflow.
- Visitors arrive from search, the Kodular community, social, and ads; many already know the product.
- Plans are Free, Pro, and Max. Legacy Premium is grandfathered. Monetize is included with Max.

## Capabilities and Constraints

- Native **Android** only. Never claim iOS.
- 200+ palette components, 174 block definitions, 1,000+ component methods, 700+ events, and 18 builder languages.
- Kodular AI: 23 tools across Advise, Edit, and Plan modes. Plan Mode is Max-only and orchestrates up to 5 screens in parallel.
- Kodular AI is open to all accounts.
- Free: 100 AI credits per month, 10 projects, 10MB assets, 5 extensions. Pro: 500 credits, unlimited projects/assets/extensions. Max: 2,000 / 5,000 / 10,000 credits, Monetize, Plan Mode, and 44 advertising components across nine networks.
- Monetize is included with Max; there is no separate activation fee. Never publish the old €15 price.
- Pricing controls are display-only; paid CTAs go to `my.kodular.io/premium`.
- Do not expose internal plan keys (`max5k`, `max10k`) or specific ad SDK versions.

## Brand Commitments

- Name: **Kodular**. Preserve the existing logo and the Kodular purple identity; the approved direction is to evolve it, not replace it.
- Voice: direct, confident, plain-spoken. Explain the product without hype.
- Existing assets: product screenshots in `public/images/creator`, testimonials in `src/data/testimonials.yml`, and Featured On logos in `src/data/featuredon.yml`.
- Never claim iOS or advertise unshipped features.

## Evidence on Hand

- Public stats confirmed 2026-12-03: **2.2M+ active developers, 5.2M+ apps created, 1.4M+ daily users in apps, 200+ countries**.
- Testimonials and Featured On entries exist in `src/data/`.
- Real product screenshots exist in `public/images/creator/`.
- Competitor comparison sources are in `src/data/comparison.js`, verified 2026-12-03; legal review is still required.
- Do not invent customers, benchmarks, or claims.

## Product Principles

1. **Two doors, one project.** Every path lands in the same editable project.
2. **Show the real product.** Use real screenshots and demos, not abstract illustrations.
3. **Prove editability.** AI output is visible and editable in the block editor.
4. **Accuracy over hype.** No iOS, no unshipped features, no stale pricing.
5. **Free-first.** The primary conversion is a free account; upgrades are explained, not pushed.

## Accessibility & Inclusion

WCAG AA contrast, keyboard-operable controls, alt text, reduced-motion support, and no horizontal scroll at mobile widths.
