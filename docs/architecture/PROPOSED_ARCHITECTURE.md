# Proposed architecture (recommendation, not approved)
## Recommendation
React + TypeScript + Vite SPA with React Router, prerendered landing/content routes where practical, deployed to Cloudflare Pages. Rationale: the product is primarily interactive (games, canvas tracing, audio, stateful lessons); a component model with route-level code splitting fits better than document-first islands, while Next.js SSR/accounts are unnecessary complexity and a larger privacy surface for a no-backend, no-child-account product. Astro remains a credible alternative if SEO content pages dominate; Next.js only if accounts/SSR become approved requirements.
## Shape
- Routes per world/activity (letters, forms, harakat, writing, games, reading, listening, stories, teacher), no mega-page; dead placeholder links are forbidden — unbuilt sections are absent or clearly marked soon and non-interactive.
- Typed content modules (letters, forms, harakat, words, stories, flags) separate from components; Arabic vocalized text with German scaffolding, explicit `lang`/`dir` isolation for German and numerals.
- CSS design tokens (color, type, spacing, radius, shadow, motion), custom illustration/icon system, self-hosted OFL fonts (no Google Fonts request), reduced-motion support, touch targets ≥44px, visible focus, canvas alternatives.
- Canvas/SVG tracing with Pointer Events and an explicit touch-action policy; WebAudio/Howler only if native audio proves insufficient.
- State: local component state first; a small store only for cross-activity progress. Persistence decision required (see decisions): session-only by default; any localStorage/IndexedDB progress must be non-personal, deletable, and documented. No backend, analytics, child accounts, cloud photos, or external handwriting OCR initially.
- Teacher tools separated from child experience (distinct route/mode with a deliberate entry), class names session-only and never transmitted.
- Security headers (CSP, HSTS, COOP/CORP, Permissions-Policy, Referrer-Policy), no third-party scripts by default.
## Testing & deployment
Vitest for content/logic, Playwright + axe for routes/viewports/keyboard, Lighthouse budgets. GitHub → Cloudflare Pages: production branch `main`, preview deployments per branch/PR, build `npm run build`, output `dist`, no secrets in repo, verify deployed commit/headers/routes after deploy, rollback by redeploying the previous known-good deployment/commit. Exact commands are finalized in Phase 1 once the stack is approved.
