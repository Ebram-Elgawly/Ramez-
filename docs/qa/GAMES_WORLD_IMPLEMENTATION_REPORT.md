# Games World — Phase 2.5 Implementation Report

Status: IMPLEMENTED — READY FOR OWNER REVIEW. Branch `feature/phase-2-5-games-world`
(stacked on Writing 2.4). No merge, no production deployment, Stories not started.

## Implemented (all playable, Arabic RTL + German LTR)
Game selection screen: 6 illustrated cards (Arabic + German title, description,
learning objective, difficulty, start anchor) + local progress (x/6 games).

A. Find the Letter (ابحث عن الحرف) — target letter among 6/9/12 by profile;
   wrong = encouraging retry, correct = stars; Explore optional count-up
   timer (no pressure, never fails the child).
B. Word Puzzle (لغز الكلمات) — scrambled letters arranged RTL; Discover shows
   the word, Build/Explore hide it (emoji + German meaning + hint + audio).
C. Memory Match (لعبة الذاكرة) — Arabic word ↔ image pairs, 3/4/6 pairs by
   profile, moves counter, replay with new shuffle.
D. Listen and Catch (اسمع واختار) — original example-word recording (labelled
   as the example word, never letter name/sound); Discover chooses the image,
   Build/Explore the written word; replay safe, no overlapping audio.
E. Letter Adventure (مغامرة الحروف) — 5 stations (find letter, word→image,
   listen→word, meaning, first letter) unlocking in sequence with a visual map.
F. Build the Sentence (كوّن الجملة) — shuffled Arabic word cards ordered RTL;
   3-token sentences (Discover), 4 (Build), up to 7 (Explore), German support.

## Profiles
Discover: fewer choices/pairs, word shown, image answers, short sentences.
Build: more choices/pairs, hidden puzzle word, written answers.
Explore: 12-letter search + optional timer, 6 memory pairs, longest sentences.

## Assets reused / honesty
28 verified letters + example words with original recordings (transcribed:
each pronounces the example word); 33 Words vocabulary (5 school words have
no verified recording and no fake audio button). Sentence content is short
authored MSA from that vocabulary, not claimed as legacy. Legacy flag/
landmark/people/animal artwork NOT reused — rights unverified (F10).
Emoji are visual supports only (F7). No backend/accounts/ads/leaderboards/
analytics; progress local-only via existing Learning Engine.

## Tests actually executed
- Typecheck: pass. Vitest: 26/26 (6 new games tests).
- Production build: pass.
- Playwright full suite: 36/36 — incl. all six games end-to-end (wrong→retry,
  correct, memory flip/restart, adventure 5 stations, sentence build),
  progress persistence after reload, German LTR, 320px no overflow,
  Axe zero serious/critical, refresh on every route, lazy-chunk failure
  error boundary (updated to GamesPage), two remaining foundation worlds.
- Screenshot: ramez-games-320.png (reviewed visually).

## Not tested
Safari/WebKit, real iPhone/Android/tablet touch, VoiceOver/NVDA (F3);
live Preview console (environment limitation) — preview deployment verified
via Cloudflare API + text fetch where possible.

## Known issues
FINAL_FIX_LIST.md updated: F4 narrowed to Stories/Listening, F10 added
(legacy game artwork rights). No new blocking issues.
