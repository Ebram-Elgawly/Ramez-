# RAMEZ Phase 2 Implementation Blueprint & Legacy Migration Audit
Date: 2026-12-31. Status: planning only; implementation NOT authorized. No code, asset download/reuse, hotlinking, backend, accounts, AI, or deployment in this pass.
Identity: Arabic for heritage children 6–10 in Germany. German is the learning bridge; Arabic is the destination. MSA literacy foundation; family dialects respected, never inferior.

## A. Current architecture audit
Repo Ebram-Elgawly/Ramez- main HEAD before blueprint: 1b56462. React 19.3.1, React DOM, React Router DOM 7.18.8; Vite 8.4.6, TypeScript 7.1.2 strict, Vitest, Playwright, axe. Scripts typecheck/test/build/test:e2e. Production ramez.pages.dev Cloudflare Pages, npm run build -> dist, SPA fallback/headers, preview all branches. Phase 1/1.5/1.6: Arabic RTL default/German LTR persisted, Discover/Build/Explore, home + 7 foundational world routes + adults + 404, original SVG mascot, comfort settings, scroll restoration. Worlds are foundation pages, not complete activities. No backend/database/auth/analytics/uploads. Known limits: live production console/network/mobile not directly inspected by available browser; Safari/Firefox/real devices/screen readers untested; legal/privacy/rights/progress/photo/OCR/domain decisions open.

## B. Original Higgsfield audit (evidence)
Source https://arabic-letters-kids.higgsfield.app/ re-fetched 2026-12-31 plus Phase 0/0.5 and parent live-browser findings. It is a long bilingual Arabic/German page plus adventure routes. Verified rendered/live: Jamal camel, 28 letters press-to-hear claim and Tā audio live, six non-connectors, four forms, tracing canvas draw/clear live, animal catch games ب/ت/ث, letter heroes, word search 6 rounds, team dictation 30 sentences/level, picture-letter, weekend story 5 pages, who-am-I 5 steps with name/photo, word guessing, flags 22 Arab League + Kurdistan, name wheel, words from learned letters, build word 30, letter stories (28 claimed; Alif text + story-01.mp3 verified), harakat, reading/word-min/listening/stories routes live in parent pass. Dead placeholder links and overlay overlaps found. Privacy claims (photo on-device, wheel temporary) supported only by reload disappearance, not network proof. Handwriting OCR explicitly needs external service/not connected. Contradictions: 6 worlds/10 sections, all available/gradual, four forms/three positions, mixed register/gender, animal games only 3 letters.

## C. Legacy inventories
### Text/vocabulary
|ID|Title|World|Type|Arabic|German|Location|Interaction|Availability|Migration|Notes|
|---|---|---|---|---|---|---|---|---|---|---|
|T1|28 letters|Letters|text/audio claim|letters/names/examples|names/translations|home + /adventures/letters|select/hear|accessible|adapt|full example list not enumerated|
|T2|Non-connectors|Letters|rule|ا د ذ ر ز و + باب مدرسة بذرة كرة مزرعة حوار|Tür Schule Samen Ball Bauernhof Dialog|home|read|accessible|ready concept|correct list|
|T3|Four forms|Letters/Writing|rule|ب بـ ـبـ ـب|Allein/Anfang/Mitte/Ende|home|select letter|accessible|adapt|fix 3-position wording|
|T4|Harakat|Sounds|rule|بَ بِ بُ بْ بّ بً بٍ بٌ|a/i/u explanations|home|read|accessible|ready concept|audio unverified|
|T5|School vocab|Words|vocab|قلم كتاب دفتر باب كرسي حقيبة|Stift Buch Heft Tür Stuhl Tasche|word search|find/write|accessible|adapt|round1 only enumerated|
|T6|Weekend/Who-am-I|Words/Listening|sentences|vocalized personal/weekend sentences|German equivalents|home/listening|choose/listen|accessible|adapt+privacy|name/photo separate|
|T7|Build words|Words|vocab|بيت etc, 30 claimed|Haus etc|home|connect/write|partial|adapt|full list unknown|

### Images/illustrations
|ID|Asset|World|Format|Location|Availability|Migration|Rights|
|---|---|---|---|---|---|---|---|
|I1|Jamal camel mascot|All|unknown|home rendered|visible|blocked|unknown; new Rami already original|
|I2|Egypt flag|Games|PNG|/images/flags/eg.png|accessible URL|blocked|unknown|
|I3|Other 22 flags|Games|unknown|flags activity|claimed|blocked|unknown|
|I4|Animal/game/story illustrations|Games/Stories|unknown|routes/home|visible/claimed|blocked|unknown|
|I5|Emoji/icon dependence|All|Unicode|home|accessible|replace|platform rendering|

### Audio
|ID|Asset|World|Language|Duration|Format/Location|Availability|Migration|Rights|
|---|---|---|---|---|---|---|---|---|
|A1|Alif story|Stories|Arabic|parent pass story audio 0:29 (route sample)|MP3 /audio/stories/story-01.mp3|URL verified|blocked pending rights/quality|unknown|
|A2|28 letter stories|Stories|Arabic|unknown|pattern not verified beyond 01|claimed|blocked|unknown|
|A3|Letter pronunciation|Letters/Sounds|Arabic|unknown|unknown; Tā audible live|partial|investigate|unknown, may be TTS|
|A4|Dictation/listening sentences|Listening|Arabic/German|unknown|unknown; German sentence audible live|partial|investigate|unknown|
|A5|Music/SFX|Games|n/a|unknown|bell no audible capture|unverified|do not assume|unknown|

### Video
No video asset or player verified in fetched text/live summary. Status: none discovered, not proof none exists behind interactions. Migration: none until inventory proves otherwise.

### Stories/reading
|ID|Title|World|Arabic|German|Audio|Availability|Migration|
|---|---|---|---|---|---|---|---|
|S1|Alif Anas/pineapple|Stories|4 rhyming lines verified|not in fetched excerpt|story-01.mp3|accessible|adapt after rights|
|S2|28 letter stories|Stories|claimed|unknown|claimed|partial|audit each|
|S3|Weekend story|Stories/Words|sentence builder 5 pages|yes|claimed bilingual|accessible|adapt|
|S4|Reading/words-from-letters|Words|generated suggestions live|yes|unknown|accessible|rebuild logic transparently|

### Games/interactive
|ID|Activity|World|Interaction|Evidence|Migration|
|---|---|---|---|---|---|
|G1|Crocodile/duck/fox catch ب ت ث|Games/Letters|catch 10 forms|routes rendered|adapt, expand beyond 3 letters|
|G2|Letter heroes|Games|shoot correct goal|route rendered|adapt, check pressure|
|G3|Word search|Words/Games|grid + write, 6 rounds|home|adapt|
|G4|Team dictation|Listening/Writing|listen 3x, 3 children write|home|teacher/class mode|
|G5|Picture-letter|Letters/Games|hear then choose, points|home|adapt|
|G6|Word guessing|Words/Games|guess letters, hearts/hint, write|home|rename, no hangman framing|
|G7|Flags|Games/Words|identify, order letters, write|home|adapt after flag rights/cultural review|
|G8|Name wheel|Teacher|names, spin|live tested|teacher-only, session-only|
|G9|Tracing/writing canvas|Writing|draw/clear|live tested|rebuild accessible canvas|
|G10|Who-am-I|Words/Listening|5 steps, name/photo, personal text|home|privacy redesign or exclude photo|

## D. Asset retrieval report
Retrieved in this pass: NONE. Only URLs discovered: story-01.mp3 and eg.png. Public accessibility is not a licence. Every legacy image/audio/text/font needs owner documentation or recreation. Recommended destination only after rights: public/assets/{images,illustrations,audio,video,characters,backgrounds,stories}/ with manifest mapping original->new, checksum, duration/dimensions, licence, attribution. Do not hotlink Higgsfield in production. Permission list: Jamal, all illustrations/flags, all audio/TTS voices, story texts, vocabulary/sentence banks, fonts/icons, game art/SFX/music if any.

## E. Migration mapping
Letters: T1-T3,G1,G5,S2. Sounds: T4,A3,A4. Words: T5-T7,G3,G6,G7,S4. Writing: T3,G4,G9. Games: G1-G7. Stories: S1-S3,A1-A2. Listening: A4,G4,T6. Teacher/adults separate: G8, dictation setup, words-from-learned-letters. Exclude/redesign: child photo/selfie, public names, OCR external service, dead links, emoji-only meaning.

## F. Gaps
Exists: rich concepts/content claims. Missing proof: full 28 examples/stories/audio files, durations/quality, rights, German support depth per item, difficulty tagging, accessibility alternatives. Needs adaptation: mega-page to routes, register/gender consistency, forms terminology, feedback without humiliation, dialect notes optional/labelled. Must create if rights fail: original illustrations, recorded MSA audio with documented consent/licence, vocabulary/sentence banks, story texts, flag assets from licensed source. Missing pedagogy: placement by ability, spaced review, speaking confidence without recording, parent home practice, teacher objectives/printables.

## G. Educational model
Shared activities, adaptive parameters. Discover: audio-first, one objective, large targets, German instructions, recognition. Build: connecting/reading words, simple sentences, less German. Explore: comprehension, longer stories, independent writing/listening. Progression letters->sounds/forms->harakat->vocab->word building->reading/writing->listening->stories/comprehension, with review loops. Feedback supportive Arabic/German; no harsh labels, loot boxes, gambling, public ranking, or shame timers.

## H. Component architecture (proposal)
Typed content separate from UI: Letter, Word, Story, ActivityDefinition, AudioAsset with rights metadata. Reusable ActivityShell (objective/instruction/demo/exercise/feedback/completion/next), ChoiceGrid, AudioButton with transcript/failure state, LetterForms, CanvasTrace (pointer+keyboard alternative, no fake OCR scoring), ProgressRing, FeedbackBanner. Route lazy loading per world/activity. No new dependency by default; native audio/canvas/SVG first. Tests per activity logic + Playwright RTL/LTR, keyboard, touch, reduced motion, media failure.

## I. Progress strategy
Proposal only: local, non-identifying completion flags (activity IDs, discovered letters) in localStorage; no name/photo/voice/free text. Visible reset for adults; shared-device warning; session-only alternative. Persistence decision requires owner approval and privacy review; local storage alone is not GDPR compliance.

## J. Privacy/safety
No accounts/backend/analytics/ads/social/DM/external child links. Photo/selfie and class names are highest risk; default exclude photo, teacher names session-only. No voice recording or handwriting transmission/OCR without separate consent, retention, vendor and legal review. German privacy docs, accessibility, asset licences need professional review. Do not claim compliance.

## K. Roadmap (reviewable, approval each step)
0 Rights/content audit completion: enumerate 28 stories/audio/examples, licence evidence or recreate list. 1 Learning engine + content schemas + ActivityShell. 2 Letters vertical slice. 3 Sounds/harakat audio. 4 Words themes. 5 Writing tracing. 6 Games reinforcement. 7 Stories. 8 Listening. 9 Progress/parent-teacher integration. 10 Full QA: interactions, RTL/LTR, mobile/tablet, keyboard/axe, reduced motion, audio/video failure, console/network on production, performance. Each step: tests, typecheck, build, diff review, small commit, owner review before next.

## L. Owner decisions
Mandatory before implementation: approve blueprint; rights evidence or recreation budget/approach; audio source (legacy vs new recordings vs TTS) and voice consent; photo feature exclude/include; progress persistence model; teacher tools scope; dialect-note scope; legal/privacy review owner. Recommendations: start Letters vertical slice, exclude photo/OCR initially, recreate assets if rights unproven, local non-identifying progress with reset.

## M. Official legacy-content reuse authorization (2026-12-31)
Project owner Ebram explicitly confirmed he owns the original RAMEZ Higgsfield website (https://arabic-letters-kids.higgsfield.app/) and authorizes reuse in the new RAMEZ platform (https://ramez.pages.dev/) of all content/assets he owns: educational text, letters/vocabulary/examples/exercises, original illustrations/images, mascots/characters, audio/pronunciation, story narration, original videos/media, stories/reading, games/interactive concepts, and other original educational materials.
Effect: owner-owned legacy assets no longer require additional permission from the project owner and may proceed to retrieval/migration planning. This supersedes earlier "blocked/unknown rights" labels ONLY for materials the owner owns. It does NOT clear third-party materials, fonts, libraries, music, stock, externally licensed assets, platform/emoji rendering, or any item whose third-party origin is possible; those remain subject to separate rights verification. It also does not prove technical retrievability, quality, completeness, or that any file has been migrated.
Migration rule: preserve original quality; retrieve original files where accessible; do not silently replace original audio/video/illustrations/content with generated alternatives; do not hotlink Higgsfield as permanent production; verify each retrieved file opens/plays, record checksum/dimensions/duration/format/conversion, and map original->destination in LEGACY_ASSET_MIGRATION_MANIFEST.md. No asset is "migrated" until retrieved, verified, and added to the repository.
Ready to proceed (owner-owned, pending retrieval/verification): T1-T7 text/vocabulary concepts, S1/S3 story/reading content, G1-G10 activity concepts (subject to privacy redesign for photo/names/OCR), I1/I4 original mascot/illustrations if owner-owned and retrievable, A1 original story audio at /audio/stories/story-01.mp3.
Still blocked/unresolved: I2/I3 flags (possible third-party set; verify source/licence or use licensed flags), I5 emoji/platform icons (replace with owned icon system), A2 full 28 story files not enumerated, A3/A4 pronunciation/listening files and possible TTS/voice rights not located, A5 music/SFX unverified, video none discovered, fonts (Google Fonts observed; family/licence to document, self-host OFL only), libraries/third-party code, full inventories/durations/quality, photo/selfie + class names privacy, external handwriting OCR, progress persistence, legal/privacy review.
Scope now: documentation + authorized migration plan only. Learning Engine, Letters world, implementation, and deployment remain unauthorized pending owner approval.

## N. Complete-content migration requirement (2026-12-31)
Owner requirement: preserve ALL original content, no reduced version, no silent omissions, no AI replacement of originals. See CONTENT_INVENTORY.md, LEGACY_ASSET_MIGRATION_MANIFEST.md, CONTENT_PARITY_REPORT.md, MIGRATION_RECOVERY_REPORT.md. Parity is currently far from 100%: 0 items migrated/verified; most media/banks Partial or unlocated. Implementation still requires explicit owner approval.
