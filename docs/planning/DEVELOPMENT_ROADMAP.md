# Development roadmap (proposed; no phase started)

## Phase 1 — Architecture & Design System
- Objectives: Stack confirmation, tokens, typography, mascot/icon direction, IA/world map, content model, privacy defaults.
- Deliverables: Design system docs, tokens, route map, content schemas, prototype shell screens (no full app).
- Dependencies: Owner answers G1–G5.
- Acceptance criteria: owner review of the phase deliverable; no dead links; privacy defaults intact; evidence-labelled report.
- Testing: Vitest for logic/content, Playwright + axe at 375/390/768/1024/1440/1920, keyboard and reduced-motion checks, Lighthouse where relevant.
- Definition of Done: criteria met, tests actually run and reported honestly, docs updated, explicit owner approval before the next phase.

## Phase 2 — Application Shell & Core Learning
- Objectives: Shell, navigation, home/world map, 28 letters, forms, non-connectors, harakat, pronunciation.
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
