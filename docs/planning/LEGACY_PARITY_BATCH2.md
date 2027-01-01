# Legacy parity batch 2 — original audio, original banks, remaining activities

Date: 2027-01-01 · Branch: `feat/legacy-parity` · No merge to `main`, no
production deployment in this batch. Owner decision remains: implement the old
«حروفي» site as exactly as possible, with safe replacements for platform,
unlicensed-asset and child-privacy risks.

## Audio: imported and verified

- Source method: `git-lfs` was not installed locally, so the required files
  were downloaded from the public `source_url` values documented in
  `tamerramez1/RAMEZ-legacy-recovery` `manifests/manifest.csv`.
- Every file was verified **before use** against the manifest SHA-256 and
  size, then re-verified after copying. `ffprobe` parsed every imported file;
  maximum duration difference from the manifest was 0.005 s.
- Imported and verified: **311/311**, rejected **0**:
  - stories 28
  - dictation 90 (easy/medium/hard × 30)
  - weekend 66 (33 Arabic + 33 German)
  - self-introduction 127 (63 Arabic + 64 German)
- Original total: **21,032,990 bytes** (20.059 MiB), total duration
  1,471.68 s.
- Conversion for lazy web delivery: mono MP3, 24 kHz; stories 64 kbps, other
  speech 40 kbps. Converted MP3 bytes before base64: **10,136,460 bytes**.
- Because the GitHub snapshot connector accepts UTF-8 only, converted audio is
  vendored as 311 lazy-loaded TypeScript data modules under
  `src/data/legacyAudio/**` (13,528,510 bytes of module text).
  `LegacyAudioButton` uses `import.meta.glob` and loads a module only when its
  button is pressed; audio is not in the initial bundle.
- Per-file source/converted bytes, SHA-256, bitrate and module path are in
  `docs/planning/legacy-audio-conversion-manifest.json`.
- Missing from the archive: Arabic `self-intro/name-prefix.mp3` (only the
  German file exists). That one button remains on clearly labelled device
  speech. Device speech is never presented as an original recording.
- Not imported: 28 letter WAVs (current UI has no path for them; embedded
  example-word audio remains), letter-house/effects audio (licensing
  undocumented), CloudFront letter videos/sprite (external/license unverified),
  flags/landmarks/people/animal images (rights unverified).

## Original texts and data

Texts, order and text↔audio-file mapping were extracted mechanically from the
public legacy app bundles and matched against archive counts/paths:

- Dictation: original 90 Arabic sentences with German translations
  (3 levels × 30); playback maps sentence index NN to
  `dictation/{level}/NN.mp3`. Interim bank replaced.
- Weekend: original 33 Arabic/German pairs in 5 categories
  (7/7/6/6/7), flattened audio numbering. Interim bank replaced.
- Self-introduction: ages 6–16, grades 1–10, 21 hobbies, 21 school options in
  original UI order; Arabic hobby/school audio number = UI order + 1, German
  files are slug-named. Card templates match the original. Names remain
  session-only; no photo/selfie.
- Word search: original 6 rounds, literal 8×8 grids, 6 words each.
  Interaction is an accessible click equivalent of the original straight-line
  drag: adjacent cells in one straight line, then write the found word.
- Build-a-word: original 95-word bank; UI presents easy/medium/hard × 30
  (90 used, 5 bank words unused), separated parts, forms help, finger writing.
- Word guesser: original 30 hinted words with Arabic/German hints, 6 hearts,
  then write the word. The original undefined-hint defect for words 31–95 is
  not reproduced.
- Words from my letters: original dictionary (228 extra + 95 compose words,
  deduplicated after normalization) with original normalization
  (أإآٱ→ا, ة→ت, ى→ي, ء→ا, ؤ→و, ئ→ي); repeated letters allowed.
- Animal games: all 28 letters (27 from the animal chunk + ت crocodile),
  catch 10 correct-form birds among distractors. Archive animal illustrations
  are not imported; emoji are the documented safe alternative. The original
  timed appearance/disappearance animation is not reproduced; the static,
  untimed board is the accessibility-safe equivalent.
- Letter heroes: any of 28 letters with original hero names, 10 shots,
  3 goals per round (correct form + 2 distractors). Click replaces the
  original drag as the accessible equivalent. Effects audio not imported.
- Name wheel: session-only names, bulk add split on newlines/Arabic/Latin
  commas/semicolons, spin chooses uniformly among remaining, chosen list,
  reset chosen, clear all, duplicates preserved. No external handwriting OCR;
  names are never stored or sent. The segmented rotating-wheel animation is
  not reproduced.
- Flags: text-only country activity (capital hint, arrange Arabic country
  name, finger-write) as safe alternative; no flag imagery imported.

### Honesty caveat

Recordings were **not independently listened to or transcribed**. Text↔file
mapping is proven by the legacy playback/data code plus archive counts, and
audio bytes are SHA-256-verified against the archive manifest. That is the
exact extent of the claim.

## Privacy and language

Arabic first with visible German support in headings/instructions; German UI
mode remains available. No child accounts, tracking, uploads, cloud photos,
selfie/photo personalization or external OCR. Progress and classroom names
remain local/session-only.

## Remaining gaps

- Flags/landmarks/people/animal illustrations, letter-house/effects/music:
  license verification or commissioned replacements required.
- CloudFront letter videos (9, ب–ر) and letter-name sprite: external/license
  unverified, not imported.
- Letter WAV recordings: not integrated; existing embedded example-word audio
  remains.
- Arabic self-intro name-prefix recording: missing from archive.
- Interaction differences: word-search click-line vs drag, animal board
  untimed/static, heroes click vs drag, name wheel without rotating segments.
- Exact visual parity pass against old-site screenshots, licensed self-hosted
  fonts, German/EU legal/privacy review, custom domain and production release
  remain open. Preview review by Ramez is required before any merge to `main`.
