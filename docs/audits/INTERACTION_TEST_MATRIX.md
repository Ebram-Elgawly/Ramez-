# Interaction Test Matrix — Phase 0.5
Classification key: Working / Partially Working / Broken / Not Accessible / Not Tested.
All execution **Not Tested** live; visible text only.
| Feature | Evidence | Status | Severity |
|---|---|---|---|
| Navigation/start | hero/sections text | Not Tested | High |
| Letter selection/audio | press-to-hear claim | Not Tested | High |
| Non-connectors/forms | content rendered | Not Tested interaction | Medium |
| Writing/tracing canvas | workshop text | Not Tested | High |
| Crocodile/duck/fox games | routes/instructions | Not Tested | High |
| Letter houses | route/instructions | Not Tested | High |
| Word search/scoring | 0/6 text | Not Tested | Medium |
| Team dictation audio | 30 sentences claim | Not Tested | High |
| Picture-letter scoring | 0 points | Not Tested | Medium |
| Weekend swipe/story | 1/5 | Not Tested | Medium |
| Name/photo card | inputs/claims | Not Tested | Critical privacy |
| Word guessing | hearts/hint | Not Tested | Medium |
| Flags | 1/23, eg.png | Not Tested | Medium |
| Name wheel/OCR | OCR not connected admitted | Partially Working by disclosure | High |
| Learned letters/build word | 6/28, 1/30 | Not Tested | Medium |
| Stories audio | story-01.mp3 link | Not Tested playback | High |
| Harakat | content rendered | Not Tested interaction | Low |
| Reset/back/mute | not in fetched text | Not Accessible in text / Not Tested | Medium |
Accessibility: keyboard/focus/screen reader/contrast/reduced motion/canvas alternative/touch targets all Not Tested; audio dependence High risk.

## Addendum — Live-browser pass (2026-12-31, synthetic data only)
Verified working at desktop 1920px: home hero/menu/quick-nav/fullscreen and Start → `/#adventure-map`; `/adventures/games`; `/adventures/letters` (28 buttons, Tā hear produced audible speech, transcript garbled); `/adventures/reading` deep link, 6 preselected letters → 15 word suggestions, word-formation canvas and harakat present; `/adventures/word-min` 4-stage lesson, typing مِنْ three times passed (1/4), word-hunt click 1/12; `/adventures/listening` German audio played correctly, synthetic names accepted; `/adventures/stories` 28 stories, guess revealed count 14, story audio 0:29 played/paused; `/adventures/writing` canvas stroke drawn and cleared; unknown route shows in-app “Seite nicht gefunden” with home link.
Defects: Exercises `/#practice`, Spelling `/#dictation`, Word formation `/#words`, Diacritics `/#vowels`, Music `/#music` are dead/placeholder sections presented as active, landing on home without corresponding content (Grammar/Texts are marked soon). Fullscreen button overlaps home pill; “Made in Higgsfield” badge overlaps quick-nav and partly a lesson button. Attention bell produced no audible output in capture (unverified). Name-wheel paste collapsed line breaks; typed line breaks worked, spin/counts updated.
Privacy evidence-limited: no DevTools/network/storage inspector was available, so no cookie/localStorage inventory. No cookie banner or Datenschutz link found on home. On-page claims: wheel names temporary/not saved; photo stays on device/not uploaded; handwriting recognition needs an unidentified external service (not tested). Synthetic wheel/listening data disappeared after reload — supports temporary handling, does not prove nothing was transmitted. Lighthouse network audit: same-origin HTML/CSS plus Google Fonts only in critical path. Photo upload and handwriting network behavior remain unverified.
Responsive: desktop verified visually; true viewport resizing unavailable, so 375/390/768/1024/1440 interaction and mobile overlap remain unverified; mobile assessed only via Lighthouse emulation.
