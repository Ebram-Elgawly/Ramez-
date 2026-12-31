# Development roadmap (Phase 1 implemented; later phases proposed)
Audience: children aged 6–10 (owner-approved), ability-based levels Discover (6–7), Build (8–9), Explore (10). Strategy: [TARGET_AUDIENCE_AND_UX_STRATEGY.md](TARGET_AUDIENCE_AND_UX_STRATEGY.md). Phase 1 detail: [PHASE_1_SPECIFICATION.md](PHASE_1_SPECIFICATION.md).

## Phase 1 — Architecture & Design System (implemented, owner review pending)
- Objectives: Stack confirmation, tokens, typography, mascot/icon direction, IA/world map, content model, privacy defaults, per the Phase 1 specification for ages 6–10.
- Deliverables: Design system docs, tokens, route map, content schemas, prototype shell screens (no full app).
- Dependencies: Owner approval to start Phase 1; answers on stack, photo feature, persistence, asset rights.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 2 — Application Shell & Core Learning
- Objectives: Shell, navigation, home/world map, level switcher, 28 letters, forms, non-connectors, harakat, pronunciation (Level 1 audio-first).
- Deliverables: Routed shell + core learning routes.
- Dependencies: Phase 1 gate.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 3 — Writing, Tracing & Audio
- Objectives: Canvas tracing, pen tools, audio playback system, transcripts, reduced-motion/touch policies.
- Deliverables: Writing workshop + audio layer.
- Dependencies: Phase 2.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 4 — Educational Games
- Objectives: Animal-letter games, letter houses, word search/build/guess, flags, scoring/feedback.
- Deliverables: Games routes with shared game framework.
- Dependencies: Phases 2–3.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 5 — Stories & Teacher Tools
- Objectives: 28 stories, German listening, dictation, name wheel, learned-letter words, teacher/child separation.
- Deliverables: Stories + teacher mode.
- Dependencies: Phases 2–4, asset rights.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 6 — Accessibility, Security & Performance
- Objectives: Axe/keyboard/contrast/targets, headers, privacy verification, Lighthouse budgets, responsive QA.
- Deliverables: Hardening report with evidence.
- Dependencies: Phases 2–5.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 7 — Production Deployment
- Objectives: Cloudflare Pages production, domain, legal pages, post-deploy verification, rollback plan.
- Deliverables: Live site + verification report.
- Dependencies: Legal review, owner release approval.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.


## Phase 1.5 product identity (owner-approved)

RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance. **German is the learning bridge. Arabic is the learning destination.** Modern Standard Arabic is the literacy foundation; family dialects are respected, never treated as incorrect. See [GERMANY_HERITAGE_LANGUAGE_STRATEGY.md](GERMANY_HERITAGE_LANGUAGE_STRATEGY.md). Phase 1 is implemented and awaiting final owner acceptance; Phase 2 remains unauthorized. Unresolved privacy, copyright, persistence, photo, OCR, legal, and deployment decisions remain open.
