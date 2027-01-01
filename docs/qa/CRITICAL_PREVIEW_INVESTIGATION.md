# RAMEZ Critical Preview Investigation — blank page

Date: 2026-12-31. Branch: fix/critical-blank-preview-audio-jamal (based on fix/full-interactive-audit-audio-labels 8d88c33). No merge, no production deploy.

## Evidence
- Owner screenshot (ramez-audit-letters-1440.png): header + footer render, main shows only "…RAMEZ" — that text is exactly the React Suspense fallback in src/app/router.tsx (`<p className="route-loading">RAMEZ…</p>`, RTL rendering shows …RAMEZ).
- The e2e screenshot test navigated to /worlds/letters and screenshotted immediately without waiting for the heading/letter cards, so it captured the lazy-route fallback. The same race hid a real axe violation (see below).
- Fetched text of https://de301d93.ramez.pages.dev/worlds/letters (2026-12-31 17:11 UTC) contains the full Letters content (h1 عالم الحروف, 28 letters, activity), so the deployed chunk itself is not permanently broken; the failure mode is a slow/failed lazy chunk leaving an indefinite, unexplained fallback with no retry.
- Direct Playwright navigation to the external Preview from this environment fails with ERR_TUNNEL_CONNECTION_FAILED (environment egress), so live console/network of the Preview could not be captured here; local production-build Playwright captures console/pageerror/requestfailed/HTTP>=400 instead. Parent live-browser pass still recommended.

## Root cause
LettersPage was route-lazy. Until its chunk resolved, main was only the fallback; if the chunk failed, there was no error boundary or retry — a permanent blank-looking page. Screenshot/QA code also did not wait for content.

## Fix
1. LettersPage (core implemented world, ~11 kB chunk) is now imported eagerly; its 28 recordings remain lazy per-play. The Letters route can no longer sit on a fallback.
2. Remaining lazy routes use lazyWithRetry (3 attempts, backoff) plus a bilingual RouteErrorBoundary with a reload button instead of an indefinite blank.
3. Loading fallback is bilingual and aria-live.
4. e2e screenshot test now waits for h1 + 28 letter cards before screenshotting.
5. New regression e2e/critical-qa.spec.ts: all 10 routes (home, 7 worlds, adults, 404) must render a visible main h1, no .route-loading remains, main text > 40 chars, zero console/page/network errors; Letters at 320px renders 28 cards without overflow.

## Bonus real bug found by fixing the race
Once Letters rendered before axe ran, axe reported serious label-content-name-mismatch on letter cards (aria-label order vs visible RTL text). Fixed by removing the redundant aria-label (accessible name now comes from visible content) and ordering choice aria-labels glyph-first.

## Tests actually run
- npm run typecheck: PASS
- npm test: Vitest 8/8 PASS
- npm run build: PASS (index 348.61 kB, gzip 112.21 kB; audio chunks unchanged/lazy)
- npm run test:e2e: Playwright 22/22 PASS (incl. axe serious/critical = 0 on home/letters/adults, overflow 320–1920, all-28-letters interaction, blank-route regression)
Screenshots: docs/screenshots/letters-1440.png, letters-390.png, letters-320.png (content visible, verified visually).
