# RAMEZ target audience and UX strategy — ages 6–10

Status: **Owner-approved target audience (2026-12-31): children aged 6–10.** Secondary audience: teachers, parents, and educational supervisors. Everything else in this document is a recommendation/specification for owner review; Phase 1 was subsequently owner-approved and implemented; this document does not authorize Phase 2 or deployment. Audit findings and unresolved privacy/copyright risks from Phase 0/0.5 remain in force.

## 1. Audience principle: ability before age
Children aged 6–10 differ widely in reading, writing, language background, motor control, attention, and prior Arabic/German exposure. RAMEZ therefore organizes experience by **recommended learning level**, never by hard age lock. A child may move up or down freely; level selection is presented as a friendly path choice (for example “Start / Grow / Challenge”), not as a test, grade, or public label. No child account or personal profile is needed to choose a level.

Design for: Arabic heritage learners, German-speaking beginners, bilingual classroom learners, children with low reading independence, and children who need audio, larger targets, reduced motion, or keyboard/screen-reader access. Adult modes must not expose child data or turn the child experience into a dashboard.

## 2. Recommended experience levels

### Level 1 — Ages 6–7: Discover
Focus: alphabet recognition; letter pronunciation; isolated/initial/medial/final shapes introduced gently; harakat; basic vocabulary; tracing/writing; simple matching/listening games.
UX: very large targets (minimum 56px for primary child actions where space allows; never below 44px); one main action per screen; minimal required reading; audio-first instructions with replay; immediate visual + sound feedback that can be muted; simple home/back navigation; short activities (about 1–3 minutes); generous spacing; mascot guidance; no timers, no failure states, no dense grids.

### Level 2 — Ages 8–9: Build
Focus: word formation; connecting letters and the six non-connectors (ا د ذ ر ز و); reading practice; vocabulary; listening comprehension; progressive challenges.
UX: more independent navigation; visible progression through worlds; scaffolded difficulty (hint → retry → reveal); meaningful feedback explaining why; slightly denser layouts while keeping targets ≥48px for primary actions; optional reading instructions with audio alternative; achievements tied to effort/mastery, not speed or ranking.

### Level 3 — Age 10: Explore
Focus: reading comprehension; longer stories; vocabulary expansion; more complex exercises; independent learning; advanced games.
UX: less childish presentation (more editorial, still friendly); greater autonomy and choice of path; optional difficulty progression; longer sessions broken into chapters/checkpoints; achievements and collections without public comparison; German scaffolding reduced as Arabic confidence grows, but always available.

Levels are profiles, not restrictions. Content metadata should tag each activity with level(s), skill, prerequisites, estimated duration, reading load, audio availability, and motor demand so the same feature can appear at multiple levels with different scaffolding.

## 3. Visual identity and art direction (recommendations, no assets yet)
Feel: playful, premium, modern, friendly, educational, creative, trustworthy. Avoid excessively childish visuals, overcrowding, excessive animation, distracting effects, inconsistent illustration, and emoji dependence (Phase 0/0.5 finding).

1. **Color palette:** warm ivory/paper background; deep teal-green primary; coral/berry accent; marigold highlight; sky/sage supporting tones; ink text. Every text/background pair must pass WCAG AA contrast; color is never the only signal (pair with icon, shape, label, or pattern). Level identity may shift accent intensity, not brand colors.
2. **Typography:** Arabic display/body pairing with clear letterforms and full diacritic support; German sans with matching x-height/weight. Candidates to evaluate for OFL licensing and self-hosting in Phase 1 (not approved yet): a rounded Arabic family for headings/letters and a highly legible Arabic text family for vocalized reading; German UI sans with tabular numerals where needed. Minimum child body text about 18px, letter glyphs far larger; line-height generous for harakat.
3. **Arabic/German pairing:** Arabic is the learning object and visual lead; German is scaffolding. Explicit `lang`/`dir` isolation for German, numerals, and mixed strings; test bidi edge cases (punctuation, numbers, parentheses) in every component.
4. **Illustration:** one consistent flat-with-soft-depth style, rounded shapes, limited palette, clear silhouettes readable at small sizes; scenes support the learning point rather than decorate randomly. No stock/generated asset is reused until rights are proven or it is recreated (open copyright risk).
5. **Mascot:** a recognizable RAMEZ companion (existing camel “جمول” concept may be retained only if rights/ownership are established; otherwise create an original mascot). Mascot roles: guide, celebrate, hint, listen/read-aloud prompt. Mascot must have reduced-motion/static states and never block content or controls (Phase 0.5 overlay defect).
6. **Iconography:** custom rounded icon set, consistent stroke/fill, paired with text or audio labels for Level 1; icons alone are insufficient for young children.
7. **Buttons:** large, clearly tappable, visible pressed/focus states, icon + short label (+ audio on demand at Level 1); primary/secondary hierarchy by size and contrast, not color alone; destructive/reset actions separated and adult-confirmed where appropriate.
8. **Cards:** one learning idea per card; large glyph/image, short title, level/skill cue, progress state; whole card tappable with a single accessible name; no nested interactive elements.
9. **Navigation:** persistent home/back, world map as the mental model, breadcrumb-like “where am I” cue for older levels, teacher/parent entry visually separate and deliberate; no dead placeholder links — unbuilt sections are absent or honestly marked soon and non-interactive.
10. **Motion:** purposeful micro-motion (feedback, letter formation stroke order, gentle mascot reaction); respect `prefers-reduced-motion`; no auto-playing distracting loops; animation never required to understand instructions; sound and motion independently mutable.

## 4. UX and accessibility requirements
- Touch targets: ≥44px absolute minimum; 48–56px preferred for child primary actions; adequate spacing to prevent adjacent taps (Lighthouse touch-target finding must not recur).
- Typography/readability: large vocalized Arabic, short lines, high contrast (AA minimum), no text over busy illustration.
- Instructions: audio-first at Level 1, icon + text + audio at Levels 2–3, replay always available; every audio item has a text alternative/transcript for adults and hearing accessibility.
- Keyboard: full operability, visible focus, logical order in RTL and LTR, skip links where appropriate; games must not be pointer-only without an alternative.
- Screen readers: semantic landmarks/headings, labelled controls, live regions for feedback/score, canvas activities with non-canvas alternatives and text descriptions of letter shape/stroke order.
- Reduced motion and sound control: honor OS setting plus in-app toggle; no essential information by motion/sound/color alone.
- RTL/LTR: Arabic RTL default for learning content; German LTR scaffolding isolated; mirrored navigation tested, not assumed.
- Tablet/classroom: design first for shared tablets (768–1024px) and phones (375/390px), then desktop; works with touch, mouse, keyboard, stylus; session reset between children on shared devices; no personal data left behind (see privacy decisions).
- Feedback: immediate, kind, specific; mistakes invite retry with a hint; no public ranking, no shaming, no countdown pressure by default.

## 5. Learning progression and feature mapping
Proposed progression (spiral: revisit earlier skills inside later activities):
1. Letter recognition → 2. Pronunciation → 3. Letter forms (incl. six non-connectors) → 4. Harakat → 5. Vocabulary → 6. Word construction → 7. Reading → 8. Writing/tracing → 9. Listening (Arabic + German) → 10. Stories → 11. Comprehension.

| Stage | Existing feature (Phase 0/0.5) | Level emphasis | Gap / proposed connection |
|---|---|---|---|
| Recognition/pronunciation | 28 letters with audio (verified present; Tā playback heard) | 1 | Verify all 28 letters, sounds, examples, German glosses |
| Forms/non-connectors | Four forms; six non-connectors taught | 1–2 | Reconcile “four forms vs three positions” wording |
| Harakat | Harakat content present | 1–2 | Dead diacritics link found live; rebuild as real route |
| Vocabulary | Letter examples, flags, learned-letter words | 1–3 | Thematic word sets tied to letters mastered |
| Word construction | Word building; 15 suggestions from 6 letters (verified) | 2 | Difficulty by letter set; meaning/audio per word |
| Reading | Reading route, word hunt, dictation claims | 2–3 | Dead practice/dictation links; graded readers missing |
| Writing | Tracing canvas (stroke + clear verified) | 1–2 | Stroke-order guidance; OCR external/unidentified — out initially |
| Listening | German listening (verified audio); Arabic story audio | 2–3 | Arabic listening comprehension exercises |
| Stories | 28 audio stories (one verified playing/pausing) | 1–3 | Text/audio rights; levelled story lengths; comprehension checks |
| Games | Animal games (ت/ب/ث), heroes, search, hangman-like, flags, wheel | 1–3 | Only 3 animal-letter games; cover all letters; remove “hangman” framing |
| Teacher tools | Name wheel, class points/names (session behaviour observed) | Adult | Separate teacher mode; privacy verification still open |

Missing connections to design (proposals, not existing features): mastery/progress map across worlds; prerequisite hints (“learn ب first”); review/spaced repetition of missed letters; story vocabulary pre-teaching; parent/teacher guidance per activity; printable/offline classroom support decision.

## 6. Phase 1 specification (prepare only; do not implement)
See [PHASE_1_SPECIFICATION.md](PHASE_1_SPECIFICATION.md) for information architecture, navigation, learning worlds, design system, typography, color tokens, component inventory, breakpoints, motion, accessibility standards, technical architecture, and testing strategy.

## 7. Unresolved decisions and risks (unchanged)
Stack approval; photo personalization (remove/local-only/defer); progress persistence (session-only vs non-personal local); asset/content/audio ownership or recreation; handwriting OCR scope; domain/hosting/legal review (GDPR/Datenschutz/Impressum/BFSG); repository name/visibility; mascot rights; Phase 1 start approval. Privacy and copyright risks remain open exactly as documented in the audits and risk register; the 6–10 decision does not resolve them.

## 8. Readiness
Documentation now consistently targets ages 6–10 with three ability-based levels. Phase 1 is specified but **implemented — see PHASE_1_IMPLEMENTATION_REPORT.md**; it requires explicit owner approval, ideally with answers on stack, photo feature, persistence, and asset rights.


## Phase 1.5 product identity (owner-approved)

RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance. **German is the learning bridge. Arabic is the learning destination.** Modern Standard Arabic is the literacy foundation; family dialects are respected, never treated as incorrect. See [GERMANY_HERITAGE_LANGUAGE_STRATEGY.md](GERMANY_HERITAGE_LANGUAGE_STRATEGY.md). Phase 1 is implemented and awaiting final owner acceptance; Phase 2 remains unauthorized. Unresolved privacy, copyright, persistence, photo, OCR, legal, and deployment decisions remain open.
