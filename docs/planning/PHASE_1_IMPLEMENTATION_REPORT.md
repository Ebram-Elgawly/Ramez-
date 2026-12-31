# RAMEZ Phase 1 implementation report

Status: **implemented and awaiting final owner acceptance; not deployed.** Owner approval on 2026-12-31 authorized Phase 1, target ages 6–10, and React + TypeScript + Vite + React Router + Cloudflare Pages preparation. Phase 2 is not authorized by this report.

## Implemented

- React 19 + strict TypeScript + Vite application with route-level lazy loading.
- Arabic-first RTL experience with a complete German LTR shell switch (`lang` and `dir` update together).
- Ability-based Discover / Build / Explore level switcher; age is guidance, never a lock.
- Distinctive warm paper, deep teal, coral, marigold, sky, berry, and sage design-token system.
- Original inline-SVG letter companion “Rami” (ر); no legacy mascot, image, audio, or third-party asset reused.
- Home/world map, seven real world foundation routes, separate adults route, and accessible 404.
- Each world states its objective, suitable levels, planned activities, implementation phase, and honestly says the full activity is not built yet. No dead placeholder links.
- Comfort settings for reduced motion and larger text; OS reduced-motion is honored initially.
- Semantic landmarks/headings, skip link, visible focus, keyboard-operable controls, live level feedback, and minimum 56px primary targets.
- No backend, database, authentication, child account, analytics, tracking, upload, external font, or third-party runtime service.
- Cloudflare Pages preparation: build `npm run build`, output `dist`, SPA fallback in `public/_redirects`, baseline security headers in `public/_headers`. No deployment or domain change was made.

## Routes

- `/` — home, level paths, world map, 11-stage progression.
- `/worlds/letters`, `/worlds/sounds`, `/worlds/words`, `/worlds/writing`, `/worlds/games`, `/worlds/stories`, `/worlds/listening` — foundation pages for later phases.
- `/adults` — separate teacher/parent/privacy/status area.
- `*` — localized 404.

## Structure

```text
src/
  app/          AppContext and router
  components/   AppShell and Mascot
  data/         typed bilingual levels, worlds, progression
  design/       tokens.css and global.css
  routes/       Home, World, Adults, NotFound
e2e/            Playwright + axe foundation tests
public/         favicon, Cloudflare redirects/headers
docs/           audits, architecture, planning, this report
```

## Verification actually run

- `npm run typecheck` — passed.
- `npm test` — Vitest: 2 files, 4 tests passed.
- `npm run build` — passed; route chunks generated for World, Adults, and NotFound.
- `npx playwright test` — 10 tests passed in Chromium:
  - Arabic RTL and German LTR switching;
  - level switching;
  - world/adults/404 routes and console-error check;
  - no horizontal overflow at 375×812, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080;
  - axe: no serious/critical violations on home, letters world, or adults;
  - keyboard skip-link focus and reduced-motion setting.
- Screenshots were captured and visually reviewed at 390, 768, and 1440px. Binary screenshots are not committed through the text snapshot route.

## Limitations and unresolved decisions

- Full letter, harakat, writing, game, story, and listening activities are not implemented in Phase 1.
- Typography currently uses system Arabic/German font stacks; no font files are bundled yet. Final OFL font selection/self-hosting remains a design decision.
- No audio assets or pronunciation are included; content/audio rights and accuracy still require owner/content review.
- Progress persistence, photo personalization, handwriting OCR, legal pages/review, domain, repository name/visibility, and mascot final approval remain unresolved.
- Safari/WebKit, Firefox, physical tablets/phones, screen readers, and Lighthouse on the new build were not run in this phase.
- Cloudflare Pages readiness is build/configuration evidence only, not a deployment claim.

## Recommended next gate

Owner visual/product review of Phase 1. If approved, Phase 2 should implement the shell refinements plus core learning: 28 letters, forms, six non-connectors, harakat, and pronunciation with verified content/audio rights.


## Phase 1.5 product identity (owner-approved)

RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance. **German is the learning bridge. Arabic is the learning destination.** Modern Standard Arabic is the literacy foundation; family dialects are respected, never treated as incorrect. See [GERMANY_HERITAGE_LANGUAGE_STRATEGY.md](GERMANY_HERITAGE_LANGUAGE_STRATEGY.md). Phase 1 is implemented and awaiting final owner acceptance; Phase 2 remains unauthorized. Unresolved privacy, copyright, persistence, photo, OCR, legal, and deployment decisions remain open.
