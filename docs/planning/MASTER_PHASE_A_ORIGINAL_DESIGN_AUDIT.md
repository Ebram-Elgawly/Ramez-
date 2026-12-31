# RAMEZ — Master Phase A: Original Design Audit, Inventory & Restoration Plan

Date: 2026-12-31 · Status: documentation only — no implementation, no merge, no production deployment.
Original: https://arabic-letters-kids.higgsfield.app/ · Current: https://ramez.pages.dev/ · Repo: Ebram-Elgawly/Ramez- · Legacy archive: Ebram-Elgawly/RAMEZ-legacy-recovery (private)

Evidence basis: fresh rendered-text inspection of the original homepage (2026-12-31), Phase 0/0.5 audits, live-browser verification, the verified public-asset recovery package (409 files, 372,760,014 bytes, 0 failures, SHA-256 manifest), and the current codebase. Visual details that require pixel-level inspection (exact hex values, font files, animation curves) are marked NOT VERIFIED rather than invented; screenshots of the original require a live-browser pass by the parent agent.

## 1. Original design audit

Identity: «حروفي | Arabic Letters», mascot **جمول (Jamal) the camel** — «رفيقك في رحلة تعلّم العربية · DEIN LERNABENTEUER», hero «مَرْحَبًا بِكَ يَا بَطَلَ الْعَرَبِيَّةِ!» with fully vocalized Arabic, clouds (☁️), stars/sparkles (✦ ⭐ ✧), balloon/rainbow emojis, CTA «ابدأ المغامرة» + «٢٨ حرفًا · 6 عوالم لاكتشافها», three trust chips (رحلتك مفتوحة / ١٠ أقسام / كل الأنشطة متاحة).

Design language (verified from content/structure; exact palette NOT VERIFIED):
- Bilingual dual-label system everywhere: vocalized Arabic headline + German uppercase eyebrow (e.g. أَقْسَامُ حُرُوفِي · UNSERE LERNBEREICHE). Arabic is the hero, German the scaffold — matches "German is the bridge, Arabic is the destination."
- Section rhythm: eyebrow → big vocalized headline with one italic/accent word → Arabic instruction + German instruction → activity card(s).
- Heavy emoji iconography (🐪 ⭐ 🧭 🎈 🔎 📝 🎧 🎯 🌈 🧩 🌍 🎡 ✍️) — playful but inconsistent; restoration should keep the warmth, replace emoji dependence with consistent SVG icons (already the current direction).
- Star/points feedback (⭐ 0/6, ⭐ 0 Punkte, hearts ♥ for attempts), numbered steps (01, ١/٥), progress fractions.
- Canvas writing surfaces with pen-color picker repeated across activities; red = non-connecting stop rule («الأحمر = يتوقف الاتصال بعد هذا الحرف»).
- Mixed numeral systems (٢٨, ١٠, 6, 30, 1/5) and mixed Fusha/colloquial + masculine/feminine address — documented inconsistencies to normalize, not reproduce.
- One giant scrolling page mixing child and teacher tools; dead placeholder links (Exercises/Spelling/Word formation/Diacritics/Music) verified live; fixed overlays (fullscreen, Higgsfield badge) overlap controls. These are defects, not identity — do not restore.

## 2. Screen-by-screen inventory (original)

1. Hero + adventure map CTA; sections menu; quick-nav; attention bell; fullscreen.
2. Learning sections overview («أقسام التعلّم», 10 sections claimed vs 6 worlds — contradiction preserved in docs).
3. Letters: 28 letters, tap to hear name + example word; six non-connecting letters rule card (ا د ذ ر ز و with connect/no-connect examples).
4. Letter forms: four forms (isolated/initial/medial/final) per selected letter.
5. Writing workshop (Schreibwerkstatt): tracing canvas, pen colors, three positions (contradicts four forms elsewhere).
6. Animal letter games: crocodile/ت, duck/ب, fox/ث — catch 10 birds with letter forms; letter heroes football shooting game.
7. Word search: 6 rounds (school round verified: قلم، كتاب، دفتر، باب، كرسي، حقيبة), grid + write-under canvas, ⭐ score.
8. Group dictation (فريق الإملاء): 3 children/team, 3 levels × 30 sentences, listen ×3 vocalized, text hidden first.
9. Picture-and-letter game: listen to letters, choose matching letter, points.
10. Weekend story: 5 swipeable pages, choose sentences AR/DE, build personal story (66 audio files recovered).
11. Who am I? (مَنْ أَنَا؟): 5 steps, name AR/DE, selfie/gallery photo (privacy-critical), personal card, 127 self-intro audio files.
12. Word guessing (مُخَمِّنُ الْكَلِمَات): hearts/attempts, hint AR/DE, then write the word.
13. Flags: 22 Arab League countries + Kurdistan (23), guess flag, order letters, write country name; flag/landmark/people images.
14. Classroom name wheel: teacher tool, names session-only claim, handwriting capture with external OCR not connected (disclosed on site).
15. Words from learned letters: teacher selects taught letters (6/28 default), word suggestions, hamza/ta-marbuta filtering note.
16. Word building: 30 words, separated letters → write connected, forms help, red non-connecting rule.
17. Letter stories: 28 stories, find/count the colored letter, recorded narration (story-01..28 mp3 + full texts recovered).
18. Harakat: fatha/kasra/damma/sukun/shadda/tanwin cards with German explanations.

Routes verified live earlier: /, /adventures/games, /adventures/letters, /adventures/reading, /adventures/word-min, /adventures/listening, /adventures/stories, /adventures/writing; unknown routes show in-app 404.

## 3. Seven-world content inventory & asset mapping

Recovered archive (verified): 409 media files — dictation 90, self-intro AR 63 + DE 64, weekend AR 33 + DE 33, letters 28 WAV, stories audio 28 + texts 28, letter-houses 6, effects 2, CloudFront letter-names sprite 1, letter videos 9 (ب ت ث ج ح خ د ذ ر only), images 52 (flags 23, landmarks 18, people 5, animals 4, favicon, webmanifest). Private archive repo: 481 files incl. manifests/story texts, media via Git LFS.

| World | Original content | Recovered assets | Current RAMEZ | Gap |
|---|---|---|---|---|
| Letters | 28 letters, forms, non-connecting rule, animal games, heroes | 28 WAV, 9 videos, 6 letter-houses, 4 animal images | Implemented + instruction fix on preview branch | Videos for 19 letters don't exist; animal/hero games not yet |
| Sounds | Harakat cards, letter sounds | letter WAVs, sprite mp3 | Placeholder page | Full harakat activities to build |
| Words | Word search 6 rounds, words-from-letters, word building 30, guessing | texts in bundle data; no dedicated word audio | Placeholder page | Vocabulary sets + activities to build |
| Writing | Tracing workshop, write-under canvases everywhere | canvas concepts only | Placeholder page | Canvas component to build (no fake OCR) |
| Games | Animal catch, heroes, picture-letter, flags, guessing, name wheel | flags/landmarks/people images (license review), effects | Placeholder page | Games to rebuild; teacher tools separated |
| Stories | 28 letter stories + weekend story | 28 texts + 28 narration mp3 + 66 weekend audio | Placeholder page | Reader + read-along to build |
| Listening | Dictation 90, self-intro 127, weekend 66 | all audio recovered | Placeholder page | Listening activities to build; photo feature privacy redesign |

## 4. Missing / blocked content

- Letter videos for 19 letters: never existed in deployed code — recreate only if owner approves new production, never claim recovered.
- Mascot/illustration source files: no standalone Jamal artwork recovered (emoji/CSS-driven on original); current original SVG mascot «رامي» exists — owner decision: keep Rami, recreate Jamal-style camel, or both.
- /presets/: no references in deployed site; nothing recovered, nothing guessed.
- Third-party license review required before production: flags, landmarks, people photos, any external music/fonts/TTS. Owner authorization covers owner-owned material only.
- Child photo/selfie + classroom names + external handwriting OCR: privacy redesign required; do not restore as-is.
- Exact original palette/typography/animation specs: NOT VERIFIED pixel-level; needs live-browser screenshot pass.

## 5. Original vs current RAMEZ

Original strengths to restore: Jamal warmth, vocalized Arabic headlines, dual AR/DE labeling, star feedback, rich activity variety, recorded narration, classroom usability.
Original weaknesses to leave behind: giant single page, dead links, emoji dependence, mixed numerals/register, child/teacher mixing, overlay overlaps, unverified privacy claims, Lighthouse accessibility 91.
Current strengths to keep: routed worlds, RTL/LTR switching with persistence, Discover/Build/Explore, local-only progress, Learning Engine + Letters with original audio, Playwright/axe QA, no dead links, privacy-by-design.
Current gap: six worlds are foundation pages; homepage identity is premium but not yet the original's playful Jamal world.

## 6. Visual restoration strategy

Recreate feeling, not defects: warm paper/sky background with clouds/stars motif, vocalized Arabic display headlines with German eyebrows, chunky rounded cards/buttons with soft shadows, star/progress feedback, mascot presence without covering content, consistent SVG icon set replacing emoji, red non-connecting rule preserved, pen-color canvas pattern shared. Keep current tokens as base (warm ivory, deep teal, coral, marigold, sky, berry, sage) and tune toward original after screenshot comparison. Arabic font: child-friendly, diacritic-safe, self-hosted OFL; German pairing clean sans. Motion: gentle, purposeful, reduced-motion respected.

## 7. Technical plan & roadmap (Phases B–F)

- B Design system + homepage restoration (tokens, components, Jamal/Rami decision, world cards, profile selector).
- C Learning Engine completion (activity shell variants: choice, match, canvas, audio-player, story-reader; progress schema).
- D Worlds one at a time with QA gate each: Letters (done, merge pending) → Sounds → Words → Writing → Games → Stories → Listening. Teacher tools (name wheel, words-from-letters, dictation) in Adults area, session-only names.
- E Integration: homepage progress, profile adaptation across worlds, language consistency.
- F Final QA: typecheck, Vitest, build, Playwright, axe, responsive 320–1920, audio checks, console/network on preview, visual comparison vs original screenshots.
Asset integration: lazy-load audio per activity (never all at once), route-level code splitting, images only after license review, SHA-256 manifest maintained per migrated asset.

## 8. Complexity estimate

Homepage/design system: medium. Sounds/Words: medium (content exists, activities new). Writing canvas: medium-high (touch, RTL stroke guidance, no fake evaluation). Games: high (multiple mechanics). Stories reader: medium (texts+audio ready). Listening: medium (audio ready, activity design + privacy). Teacher tools: medium. Overall: several focused phases, each separately reviewed — not one uncontrolled change.

## 9. Owner decisions required before Phase B

1. Mascot: keep Rami, recreate Jamal camel, or both?
2. Merge approved Letters instruction fix to production first?
3. License review path for flags/landmarks/people images (verify, replace, or drop).
4. Photo/selfie feature: drop, local-only redesign, or defer?
5. Teacher tools scope in Adults area.
6. New letter videos for 19 letters: produce later or skip?
7. Dialect notes scope (MSA foundation, family dialects respected).

Recommendation: approve Phase A, then Phase B design system + homepage on a feature branch with Cloudflare Preview; production only on explicit approval.
