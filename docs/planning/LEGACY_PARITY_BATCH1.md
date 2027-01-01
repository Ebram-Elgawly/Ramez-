# Legacy parity batch 1 — Stories + Listening (branch `feat/legacy-parity`)

Date: 2027-01-01 · Owner decision: implement the old «حروفي» site as exactly as
possible on the new site, using the recovered archive. No merge to `main`, no
production deployment in this batch.

## Implemented

### Stories world (`/worlds/stories`)
- All **28 recovered story texts** from `tamerramez1/RAMEZ-legacy-recovery`
  `stories/stories.json`, vocalized Arabic, one per letter.
- Letter picker (28), reader with the target letter highlighted in the text,
  count-the-letter activity with guess/check and local progress
  (`story-<id>` discovered, `stories-count-<id>` completed).
- Each story maps to its original recording
  `legacy/RAMEZ-LEGACY-RECOVERY/audio/stories/story-NN.mp3` with SHA-256 and
  duration recorded in `src/data/stories.ts`.

### Listening world (`/worlds/listening`)
- **Team dictation**: 3 children, 3 levels × 30 sentence slots (90, matching
  `audio/dictation/{easy,medium,hard}/01..30.mp3`), listen first, text hidden,
  write, reveal + German translation, local progress.
- **Weekend story builder**: 5 pages/categories, 33 Arabic/German sentence
  pairs (matching `audio/weekend/01..33.mp3` + `de/01..33.mp3`), choose
  sentences, personal story list, per-sentence AR/DE audio buttons.
- **Who am I?**: name in Arabic + German (session state only, never stored or
  sent), age 6–16 (11), grade 1–10 (10), 21 hobbies, 21 school options —
  matching the archive self-intro sets (63 AR + 64 DE files) — personal card
  in Arabic and German with listen buttons. **No photo/selfie feature**
  (privacy redesign; the original offered selfie/gallery upload).

Arabic stays first with visible German support (dual headings/instructions);
German UI mode remains available. No accounts, tracking, uploads or external
services. Progress is local-only (`ramez-progress-v1`) and stores no names.

## Audio asset blocker (exact)

The archive media are **Git LFS** objects (pointer files of ~130 bytes; e.g.
`audio/weekend/01.mp3` → oid `cbb24349…`, size 28046). In this environment:
- `git-lfs` is not installed and there is no authenticated Git/gh/SSH access
  to clone the private archive;
- the GitHub connector reads LFS pointers, not media bytes, and its snapshot
  push accepts UTF-8 files only (≤16 MiB), so binary audio cannot be vendored
  through it;
- hotlinking the old Higgsfield URLs is not a production solution.

Therefore original recording **bytes are not yet vendored**. The UI attempts
`/assets/legacy/audio/…` first; until the LFS files are imported into
`public/assets/legacy/audio/…` (same relative paths as the archive), playback
falls back to **clearly labelled device speech** — never presented as the
original recording. Import step once LFS access exists: copy
`audio/stories`, `audio/dictation`, `audio/weekend`, `audio/self-intro` from
the archive into `public/assets/legacy/audio/`, verify SHA-256 against
`manifests/manifest.csv`, optionally transcode to Opus/MP3 64–96 kbps mono,
and the existing buttons will play the originals with no code change.

Batch audio sizes from the manifest: stories 9.34 MiB, dictation 5.98 MiB,
weekend AR 0.95 + DE 0.57 MiB, self-intro AR 2.16 + DE 1.05 MiB (≈20 MiB
total before compression; lazy per-activity loading required).

## Transcript honesty

The manifests document counts/paths/sizes/durations/SHA-256 but **not**
dictation or weekend sentence transcripts. The dictation (90) and weekend
(33) sentence banks in `src/data/listening.ts` are new interim practice texts,
labelled as such in the UI; they are not claimed to be transcripts of the
original recordings. Self-intro options are reconstructed from the German
archive filenames (`de/hobby-*.mp3`, `de/school-*.mp3`, ages/grades) with
Arabic equivalents; the Arabic numeric file order for hobbies/school must be
verified against the recordings during LFS import. Story texts are the
recovered originals.

## Not in this batch (remaining parity gaps)

Animal catch games (ب/ت/ث, 10 birds), letter heroes shooting, word search
6 rounds, word guesser, flags 23 (license review required — flags/landmarks/
people images not imported), name wheel (teacher tool, session-only),
words-from-learned-letters, build-a-word 30 with finger writing, letter
videos (9 exist, CloudFront/external — license review), letter-houses/effects
audio, exact visual parity pass vs original screenshots.

## Verification (this branch)

- `npm run typecheck` — pass
- `npm test` — Vitest 8 files / 28 tests pass (incl. new stories/listening data tests)
- `npm run build` — pass
- Playwright: new `e2e/stories-listening.spec.ts` 3/3 pass (incl. axe serious/critical = 0);
  full suite re-run after updating the two acceptance tests that asserted the
  old placeholder pages.

## Superseded by batch 2 (2027-01-01)

The audio blocker and interim-bank notes above are historical. Batch 2
imported and SHA-256-verified 311 original recordings, replaced the interim
dictation/weekend/self-intro banks with extracted original data, and added the
remaining activities. See `LEGACY_PARITY_BATCH2.md`.
