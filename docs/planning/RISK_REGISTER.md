# Open risks register
| ID | Risk | Severity | Probability | Impact | Mitigation | Status | Owner approval |
|---|---|---|---|---|---|---|---|
| R1 | Children's names/photos/class lists transmitted or persisted | Critical | Unknown | Privacy/legal harm | Local/session-only by design, no backend/analytics, synthetic-data tests, network verification | Open, unverified on old site | Yes |
| R2 | Asset/content copyright unknown (mascot, audio, flags, illustrations, texts) | Critical | High | Takedown/rework | License register; recreate or license before reuse | Open | Yes |
| R3 | Handwriting OCR external service unidentified | High | Medium | Child data leaves browser | Out of scope initially; any OCR needs named processor + legal review | Open | Yes |
| R4 | Mobile responsive/canvas behavior unverified | High | Medium | Unusable on phones/tablets | Playwright viewports 375–1920, touch/canvas QA in every phase | Open | No |
| R5 | Accessibility gaps (contrast, targets, keyboard, canvas, audio dependence) | High | High (Lighthouse 91) | Excludes children | Tokens, ≥44px targets, axe/keyboard/reduced-motion gates | Open | No |
| R6 | Dead placeholder links presented as active | Medium | Verified present | Trust/UX damage | No dead links rule; soon sections non-interactive | Open | No |
| R7 | Educational content errors/inconsistencies (forms vs positions, register/gender, translations) | Medium | Medium | Wrong learning | Typed content model + editorial review, no silent corrections | Open | Yes |
| R8 | Audio assets missing/rights/pronunciation quality | Medium | Medium | Broken lessons | Inventory, re-record/license, transcripts | Open | Yes |
| R9 | Progress persistence expectations vs privacy | Medium | Medium | Data loss or over-collection | Non-personal local progress + delete-all, owner decision | Open | Yes |
| R10 | Performance regressions from games/audio/canvas | Medium | Low (Lighthouse perf 100 mobile home) | Slow load | Route splitting, lazy audio, budgets | Open | No |
