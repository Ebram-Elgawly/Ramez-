# RAMEZ Interaction Test Matrix (2026-12-31)

Automated in e2e/critical-qa.spec.ts + existing suites; Playwright 22/22 PASS on local production build.

| Area | Action | Expected | Actual | Status |
|---|---|---|---|---|
| Routes | Open /, 7 worlds, /adults, 404 | Visible h1, real content, no fallback left | All render, 0 console/network errors | PASS |
| Letters 320px | Open at 320×568 | 28 cards, no overflow | PASS, screenshot letters-320.png | PASS |
| Each of 28 letters | Select card | Detail heading حرف <name>, example, forms | PASS ×28 | PASS |
| Audio label | Read button | «اسمع كلمة المثال «<example>»», never name/sound | PASS ×28 | PASS |
| Semantics note | Read detail | اسم الحرف stated separately from spoken example | PASS ×28 | PASS |
| Hint | Click أحتاج تلميحًا | Hint names the example word | PASS ×28 | PASS |
| Wrong answer | Pick non-correct choice | Retry feedback حاول مرة أخرى | PASS ×28 | PASS |
| Correct answer | Pick correct glyph | رائع، أحسنت | PASS ×28 | PASS |
| Progress | Complete all, reload | أنشطة مكتملة: 28 persists | PASS | PASS |
| Language | Switch to Deutsch mid-state | LTR, Beispielwort hören, progress kept | PASS | PASS |
| Audio playback | Click example audio (existing letters.spec, تفاح) | Plays, no console error | PASS | PASS |
| Home/nav/levels/settings | Existing foundation suite | RTL/LTR, persistence, scroll, keyboard, reduced motion | PASS | PASS |
| Axe | Home/Letters/Adults | No serious/critical | PASS after aria-label fix | PASS |

Not tested here: live Preview console (egress tunnel failure in this environment; fetched Preview text shows full content), Safari/real devices/screen readers, audible listening to all 28 in this pass (transcription evidence is in LETTER_AUDIO_SEMANTICS_AUDIT.md from the prior audit).
Six non-Letters worlds remain honest foundation pages (no fake activities) — implementing them is a later phase, not this QA task.
