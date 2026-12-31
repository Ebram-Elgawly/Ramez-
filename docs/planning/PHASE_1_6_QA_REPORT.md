# RAMEZ Phase 1.6 — Production Polish & Final QA

Date: 2026-12-31. Scope: three production defects only. Phase 2 not started.

## Fixes
1. Language persistence: locale stored in localStorage (`ramez-locale`), validated (`ar`/`de` only, invalid/unavailable falls back to Arabic), applied before first paint via inline script in index.html, `lang`/`dir`/title consistent. No personal data stored.
2. Worlds navigation: hash-scroll manager in AppShell scrolls `#worlds` into view (smooth, or auto with reduced motion) and moves focus to the section; works from home and other routes. `scroll-margin-top` already accounts for sticky header.
3. Language selector: globe SVG icon added with flex gap and non-shrinking icon; no overlap in RTL or LTR (verified by bounding-box test).

## Verification (local, production build via Playwright preview)
- TypeScript typecheck: pass.
- Vitest: 4/4 pass.
- Production build: pass.
- Playwright Chromium: 16/16 pass, including no horizontal overflow at 320×568, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1440×900, 1920×1080; axe no serious/critical on home/world/adults; keyboard focus; reduced motion; language persistence; worlds nav; icon overlap.
- Mobile screenshot visually reviewed at 390px.

## Not verified
Safari/Firefox, real devices, screen readers. Production verification after Cloudflare Pages deploy is recorded in the delivery report.
