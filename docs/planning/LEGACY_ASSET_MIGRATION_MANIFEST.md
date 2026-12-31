# RAMEZ Legacy Asset Migration Manifest & Plan
Date: 2026-12-31. Status: plan only; NO asset retrieved, verified, added to repo, implemented, or deployed in this pass.
Authorization: owner Ebram confirmed ownership of https://arabic-letters-kids.higgsfield.app/ and authorized reuse of all owner-owned content/assets in https://ramez.pages.dev/. Third-party/fonts/libraries/music/stock/externally licensed assets remain separately verified. Preserve original quality; never silently replace originals with generated alternatives; no permanent Higgsfield hotlinking.
Destination structure (proposed): public/assets/{images,illustrations,audio,video,characters,backgrounds,stories}/ plus typed content data for text. A file counts as migrated only after retrieval + open/play verification + checksum/dimensions/duration recorded + committed to repo.
| ID | Original asset/content | Original location | Rights basis | Retrieval status | Proposed destination | Next verification |
|---|---|---|---|---|---|---|
| T1 | 28 letters/names/examples | home, /adventures/letters | Owner-owned authorized | Not retrieved; full examples unenumerated | src content data (letters) | Enumerate all 28 + German support |
| T2 | Non-connectors rule/examples | home | Owner-owned authorized | Content identified | Letters content data | Educational check |
| T3 | Four letter forms | home | Owner-owned authorized | Content identified | Letters/Writing content data | Fix forms/positions terminology |
| T4 | Harakat set | home | Owner-owned authorized | Content identified | Sounds content data | Audio pairing check |
| T5 | School vocabulary | word search | Owner-owned authorized | Round 1 only | Words content data | Enumerate all rounds |
| T6 | Weekend/Who-am-I sentences | home/listening | Owner-owned authorized; personal data excluded | Partial | Words/Listening content data | Privacy redesign, no child name/photo |
| T7 | Build-words 30 | home | Owner-owned authorized | Partial, full list unknown | Words content data | Enumerate 30 |
| S1 | Alif story text | stories | Owner-owned authorized | Text identified | Stories content data | Full text/German support |
| S2 | 28 letter stories | stories | Owner-owned authorized if owner-owned | Claimed, not enumerated | Stories content data | Audit each story |
| S3 | Weekend story 5 pages | home | Owner-owned authorized | Identified | Stories content data | Page text/audio mapping |
| I1 | Jamal mascot/characters | homepage visual, URL unknown | Authorized if owner-owned | Inaccessible URL unknown | public/assets/characters/ | Locate original file/quality |
| I4 | Animal/game/story illustrations | routes, URLs unknown | Authorized if owner-owned per file | URLs unknown | public/assets/illustrations/ | Per-file provenance + dimensions |
| I2 | Egypt flag eg.png | /images/flags/eg.png | Possible third-party; NOT cleared | URL known, not retrieved | public/assets/images/flags/ only if licensed | Source/licence verification |
| I3 | Other 22 flags + Kurdistan | flags activity | Possible third-party; NOT cleared | Pattern inferred only | Licensed flag set | Source/licence + cultural review |
| I5 | Emoji icons | inline | Platform, not owned | n/a | Owned SVG icon system | Replace, do not migrate |
| A1 | Alif story audio story-01.mp3 | /audio/stories/story-01.mp3 | Authorized if owner-owned | URL known, not retrieved | public/assets/audio/stories/ | Download on approval, play/duration/checksum |
| A2 | Remaining story audio | claimed | Authorized if owner-owned | Files unenumerated | public/assets/audio/stories/ | Enumerate 02-28 existence |
| A3 | Letter pronunciation | letters route, audible Tā | Owner-owned vs TTS unknown | File unknown | public/assets/audio/letters/ | Locate files, voice/TTS rights |
| A4 | Dictation/listening audio | listening/dictation | Owner-owned vs TTS unknown | File unknown | public/assets/audio/listening/ | Locate files, rights, transcripts |
| A5 | Music/SFX | claimed | Unknown/third-party possible | Unverified | Only if licensed | Inventory/licence |
| V1 | Video | none discovered | n/a | None found | public/assets/video/ if later proven | Do not assume existence |
| F1 | Fonts | Google Fonts observed | Third-party | Family undocumented | Self-hosted OFL only | Licence record |
| G1-G10 | Game/activity concepts | routes/home | Owner-owned concepts authorized | Concepts identified | Rebuild as typed activities (later approval) | Privacy: photo/names/OCR excluded/redesigned |
## Blockers removed
Owner permission for owner-owned text, illustrations, mascot/characters, audio, stories, videos, games/concepts. Migration planning/retrieval may proceed on next approval.
## Blockers remaining
Per-file provenance (owner vs third-party), flags/fonts/music/libraries/TTS-voice licences, unknown URLs for mascot/illustrations/most audio, unenumerated 28 stories/examples/word lists, durations/quality/checksums, video existence, child photo/class-name privacy, external OCR, progress persistence, legal/privacy review, and explicit approval before retrieval implementation/Learning Engine/Letters/deployment.

## Complete-content audit update (2026-12-31)
Every discovered item is tracked in CONTENT_INVENTORY.md with category counts in CONTENT_PARITY_REPORT.md. Ownership classes: OWNER_AUTHORIZED (owner text/concepts/stories), THIRD_PARTY_LICENSE_REQUIRED (flags/fonts/OCR/music/libraries), OWNERSHIP_UNCLEAR (voice/TTS, per-file illustrations), UNAVAILABLE (video, unlocated media). Migration status for all items: Not Started/Planned; none Migrated/Verified. Destination mapping: Letters→Letters world, Harakat/pronunciation→Sounds, vocabulary/build/search→Words, tracing/finger-write→Writing, 18 activities→Games/teacher tools, 28 stories+weekend→Stories, dictation/DE listening→Listening. Recovery sequence and blockers: MIGRATION_RECOVERY_REPORT.md.
