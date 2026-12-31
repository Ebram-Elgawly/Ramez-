# RAMEZ Phase 1 specification — architecture & design system (implemented — see PHASE_1_IMPLEMENTATION_REPORT.md)

Status: **implemented in Phase 1 and awaiting final owner acceptance; not deployed.** This specification records the approved foundation; it does not authorize Phase 2. Target audience: **children aged 6–10** (owner-approved 2026-12-31), levels Discover (6–7), Build (8–9), Explore (10), ability-based and freely switchable. See [TARGET_AUDIENCE_AND_UX_STRATEGY.md](TARGET_AUDIENCE_AND_UX_STRATEGY.md).

## Information architecture
- Home / world map (level-aware entry, mascot guide, continue/review cue if persistence is approved).
- Worlds: Letters (28 letters, forms, non-connectors), Sounds & Harakat, Words (vocabulary, word building, reading), Writing Studio (tracing/writing), Games, Stories (28 audio stories), Listening (Arabic/German), Flags & Culture (if retained after content review).
- Adult area (separate deliberate entry): Teacher tools (name wheel, class activities), Parent/teacher guidance, Privacy/Datenschutz, Impressum, accessibility statement/settings.
- Every route is real; no dead placeholder links. Unbuilt areas are absent or marked soon and non-interactive.

## Navigation
Persistent home/back; world-map mental model; level switcher framed as path choice; audio replay and sound/motion toggles reachable in ≤2 taps; teacher entry visually distinct from child navigation; RTL mirroring tested; deep links work for every activity (verified expectation from Phase 0.5).

## Learning worlds
Each world defines: learning objective, level range, prerequisites, activity list, reading load, audio needs, motor demand, session length, feedback model, and content schema. Worlds map to the 11-stage progression in the strategy doc; activities are tagged by skill/level so progression is data-driven, not hard-coded page order.

## Design system
- Tokens: color, typography, spacing (4/8pt scale), radius, shadow, motion duration/easing, target sizes, focus ring, z-index/overlay rules (overlays must never cover controls — Phase 0.5 defect).
- Color tokens (semantic, AA-checked pairs): background/paper, surface, ink, primary, accent, highlight, success, warning, error, focus; level accent variants; high-contrast adjustments documented.
- Typography tokens: Arabic display, Arabic text (vocalized), German UI; sizes for glyph/heading/body/caption per level; line-height for harakat; self-hosted OFL fonts only, subset and preloaded responsibly.
- Components inventory: AppShell, WorldMap, LevelSwitcher, MascotGuide, AudioButton/Replay, LetterCard, LetterDetail, FormDiagram, HarakatChip, WordCard, ActivityCard, GameShell (score/feedback/reset), TracingCanvas + alternatives, StoryPlayer + transcript, FeedbackToast/LiveRegion, ProgressMap, TeacherGate/TeacherTools, SettingsToggles (sound/motion/text size), Empty/Soon states, Error/404.
- States for every component: default, hover, focus-visible, pressed, disabled, loading, success, retry/hint, reduced-motion, RTL/LTR, long German/Arabic text overflow.

## Responsive breakpoints
Design and test at 375, 390, 768, 1024, 1440, 1920px (Phase 0.5 set). Tablet classroom use is a primary target. No horizontal overflow; canvas scales with devicePixelRatio and pointer accuracy; grids collapse without shrinking targets below minimums.

## Motion principles
Purposeful, brief, interruptible; stroke-order animation for letter formation; celebration without distraction; `prefers-reduced-motion` plus in-app toggle; no essential meaning by motion alone; mascot static fallback.

## Accessibility standards
WCAG 2.2 AA target; keyboard operability; visible focus; screen-reader semantics and live feedback; contrast AA; targets ≥44px (48–56px preferred); audio transcripts/alternatives; canvas alternatives; RTL/LTR correctness; axe + manual keyboard/screen-reader checks as release gates. BFSG applicability to be confirmed in legal review.

## Technical architecture (owner-approved stack)
React + TypeScript + Vite + React Router, CSS design tokens, Canvas/SVG, native audio first (Howler only if needed), typed content modules separate from components, route-level code splitting, no backend/accounts/analytics/cloud photos/external OCR initially, session-only names, self-hosted fonts, security headers, Cloudflare Pages. Alternatives (Astro, Next.js) compared in architecture doc; implemented in Phase 1 foundation; later phases require separate approval.

## Testing strategy
Vitest for content/logic (28 letters, forms, non-connectors, harakat, word data); Playwright + axe across the six viewports; keyboard/reduced-motion/RTL tests; audio playback and canvas pointer tests; privacy tests (no network transmission of names/photos, session clear on shared devices); Lighthouse budgets (protect Phase 0.5 performance 100, raise accessibility above 91); content review checklist for Arabic/German accuracy. Report only tests actually run.

## Phase 1 deliverables and gate
Deliverables: approved IA/route map, design tokens, typography/color decisions, component inventory with states, mascot/icon direction, content schemas, privacy defaults, prototype shell screens. Gate: Phase 1 was owner-approved and implemented; explicit owner acceptance and separate approval are required before Phase 2.


## Phase 1.5 product identity (owner-approved)

RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance. **German is the learning bridge. Arabic is the learning destination.** Modern Standard Arabic is the literacy foundation; family dialects are respected, never treated as incorrect. See [GERMANY_HERITAGE_LANGUAGE_STRATEGY.md](GERMANY_HERITAGE_LANGUAGE_STRATEGY.md). Phase 1 is implemented and awaiting final owner acceptance; Phase 2 remains unauthorized. Unresolved privacy, copyright, persistence, photo, OCR, legal, and deployment decisions remain open.
