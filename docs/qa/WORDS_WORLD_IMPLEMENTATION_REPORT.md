# Words World (Phase 2.3) — Implementation Report

Branch: `feature/phase-2-3-words-world` (stacked on Sounds `feature/sounds-world`). No merge, no production deploy, Writing not started.

## Implemented
- Discover: 33 word cards in 6 categories (animals, food, nature, home, school, body) with Arabic word, German meaning, AR/DE example sentence, visual support, replayable original audio where verified.
- Match word→image, match word→German meaning, listen→choose written word, build-a-word (RTL letter ordering with reset), missing-letter, word-in-context sentence.
- Profiles differ meaningfully: Discover ≤3-letter words + 3 choices; Build ≤4 letters + 4 choices; Explore all 33 + 6 choices.
- Local progress only (`word-*` discovered, `words-*` completed), Letters/Sounds progress preserved. Arabic RTL / German LTR throughout.

## Verified content & assets
- 33 vocabulary entries. 28 reuse the original example-word recordings transcribed in the full interactive audit — each recording pronounces exactly the displayed word.
- 5 school words (قلم، دفتر، باب، كرسي، حقيبة) from the recovered original word-search round 1 (School) in CONTENT_INVENTORY.md; no verified isolated recording, so no audio button (honest gap, FINAL_FIX_LIST F8).
- 0 original images integrated; emoji are visual supports only (F7). No third-party assets, backend, accounts, analytics.

## Tests actually executed
- `npm run typecheck` pass. `npm test` Vitest 16/16 (4 new words tests).
- `npm run build` pass.
- `npm run test:e2e` Playwright 32/32 (2 new words tests: all six activities, category filter, progress persistence, German LTR, profile choice counts, 320px overflow-free, axe zero serious/critical).

## Not tested / limitations
Safari, real devices, screen readers (F3). Word-search rounds 2–6 and build-a-word 30-word bank remain partial in the archive and were not invented.
