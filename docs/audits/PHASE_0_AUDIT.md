# RAMEZ — Phase 0 Complete Website Audit & Reverse Engineering
Date: 2026-12-31. Existing: https://arabic-letters-kids.higgsfield.app/ Repo: https://github.com/Ebram-Elgawly/Ramez-
Scope: research only. No code, modification, deployment, asset download/reuse.

## Verification boundary (Critical honesty)
Fetched rendered text of homepage + 4 linked game routes and read repo via GitHub connector. As a generic subagent I cannot operate live browser/devtools/screenshots/Lighthouse/responsive viewports; therefore visual pixel values, interaction execution, audio playback, canvas behavior, console/network, CWV, and 375/390/768/1024/1440/1920 layouts are UNVERIFIED and require parent live-browser pass. Do not treat this as full visual QA.

## 1 Executive Summary
Product is “حروفي | Arabic Letters”, bilingual Arabic/German children learning adventure with mascot جمول camel. It is far richer than alphabet page: 28 letters, claimed 6 worlds/10 sections, letter forms, non-connecting letters, tracing/writing canvases, games, word search, dictation team, picture-letter, weekend story, self-introduction/photo card, hangman-style guessing, flags, name wheel, words-from-learned-letters, build-a-word, letter stories/audio, harakat. Main risk for rebuild: one very long homepage containing many stateful activities, unclear progression/navigation, child data/photo/name inputs, accessibility/audio dependence, asset rights, and no source in repo.
Verdict: preserve educational inventory and bilingual pedagogy; rebuild as routed modular app, not one mega-page. Phase1 should not start until live-browser responsive/interaction audit + content/data export decisions.

## 2 Page Inventory (verified fetched)
- `/` long single page, all sections below.
- `/adventures/crocodile` مغامرة التمساح, catch 10 ت forms.
- `/adventures/animal-letters/b` duck catch 10 ب forms.
- `/adventures/animal-letters/th` fox catch 10 ث forms.
- `/adventures/letter-houses` أبطال الحروف / choose letter, football goal forms.
Other routes not discoverable from fetched links: UNVERIFIED, not nonexistent.

## 3 Functional Inventory
Hero/start, claims 28 letters/6 worlds/10 sections/all activities open. Learning sections intro (some work, others gradual). Alphabet press-to-hear + example word (interaction claimed, audio unverified). Six non-connectors ا د ذ ر ز و with examples/translations/connection diagrams. Four forms explorer (ب default). Writing workshop: choose letter, trace forms, pen color, canvas (behavior unverified). Games cards above. Word search round1/6 school, 6 words, stars, find then write. Team dictation: 3 children, difficulty/sentence selection, 30 sentences/level, listen vocalized sentence 3x slow, text hidden. Picture-letter quiz points, press hear then press choose. Weekend: 5 pages swipe, choose sentences AR/DE audio, story builder count. Who am I: 5 steps, name AR/DE inputs, personal card 6 sentences, selfie/gallery photo stated local-only. Word guess: hearts/attempts, hint, letter picker, then write. Flags: 1/23, Egypt image, arrange letters, write country; 22 Arab League + Kurdistan regional note. Name wheel: class names typed/handwritten Prowise, pen, recognized-name review, bulk names, remaining/chosen, session-only/not saved; handwriting OCR explicitly not connected. Words from learned letters: select letters 6/28 default, teacher note repeats/hamza/ta marbuta filtering. Build word: 1/30 بيت, separated letters, write connected, forms help, red non-connector rule. Stories: choose letter, count highlighted letter, recorded audio story-01.mp3, Alif story text. Harakat: fatha/kasra/damma/sukun/shadda/tanwin with ب examples and German explanations.
Forms/inputs: name AR/DE, photo selfie/gallery, guess count, wheel names/recognized name/bulk, canvases, selectors. No account/payment/contact form observed in fetched text.

## 4 Visual Design Analysis (text-evidenced only)
Playful bilingual editorial: Arabic vocalized display headings + German uppercase kickers, emojis as iconography (cloud/camel/star/compass/balloon/animals), mascot-led hero, cards, stars/hearts, rainbow/flag imagery. Exact colors/fonts/sizes/radius/shadows/spacing UNVERIFIED without screenshots/CSS. Strength: warm, child-friendly, Arabic-first with German scaffolding, consistent adventure metaphor. Risk: emoji-heavy icon system may look inconsistent across OS and weaken brand/asset ownership; dense bilingual text can overwhelm young children; long page dilutes hierarchy. Recommendation: custom illustration/icon system, Arabic display + readable Arabic body + German UI font, tokenized color/spacing/radius/shadow, reduced-motion.

## 5 UX/Product
Audience: Arabic-learning children in German context, plus teachers (class wheel, dictation team, learned-letter filter) and parents. Journey: open exploration, no locked progression; good autonomy, weak curriculum path/mastery. Feedback: stars/points/hearts/counts; correctness feedback details unverified. Engagement: mascot, games, audio, writing, personalization, stories. Problems: 10 sections on one scroll, mixed child/teacher tools, unclear start/next, repeated writing canvases, possible reading load, photo/name privacy, no visible progress persistence/account (unverified). Opportunities: worlds map, letter journey, mastery states, teacher mode separate, parent dashboard only if needed, offline/PWA, printable worksheets.

## 6 Technical Findings
Fetched text proves server-rendered/crawlable content and clean routes for games; title حروفي | Arabic Letters. Framework/libraries/state/backend/APIs/storage/animation/audio implementation UNVERIFIED—no source/devtools access in this pass. Asset URLs observed: /images/flags/eg.png, /audio/stories/story-01.mp3. Photo/names claim local/session-only; must verify network/storage before trusting. Repo: public, default main, created 2026-12-31, one Initial commit 7d68c29, only README.md 8 bytes. No app code/assets/license/CI.

## 7 Asset Inventory
Mascot جمول (format/rights unverified), emoji icons, flag PNGs pattern /images/flags/*.png (only eg verified), story audio /audio/stories/story-01.mp3 (only verified), likely letter/animal/game graphics and sounds unverified. Do not reuse until ownership/license established; inventory via live network pass.

## 8 Responsive
UNVERIFIED at all requested widths in this subagent pass. Risks from content: long bilingual headings, canvas + side panels, word-search grid, 28-letter grids, wheel, flag letter tiles, swipe pages, touch targets, RTL/LTR mixing. Parent live-browser must screenshot/test 375/390/768/1024/1440/1920, overflow, canvas pointer/touch, nav.

## 9 Performance/SEO/Accessibility
SEO positive: crawlable text, descriptive title, clean game routes. Unknown: meta description/OG/lang/dir/canonical/sitemap/robots/schema, heading order beyond fetched, alt text (Egypt flag alt observed), focus/keyboard, contrast, target size, reduced motion, audio captions/transcripts, canvas alternatives. Performance/CWV/bundle/image/font/audio sizes UNVERIFIED; long page + many activities suggests code-splitting/lazy routes critical. Lighthouse required.

## 10 Findings by Severity
Critical: child photo/name/class-name handling unverified privacy/security; asset/content rights unknown before reuse; no source/backup in repo.
High: mega-page architecture/state; unclear progression; responsive/canvas/accessibility unverified; audio dependence; teacher/child mode mixing; handwriting OCR promised workflow incomplete.
Medium: emoji icon inconsistency; bilingual density; repeated patterns not componentized visibly; progress persistence unclear; SEO metadata unknown.
Low: claims inconsistency 6 worlds vs 10 sections; story gendered imperative اختاري/اقرئي vs neutral elsewhere; some German/Arabic copy polish.
Each: evidence sections above; solution in roadmap.

## 11 Proposed Stack/Architecture
Astro or Next? Recommend React+TypeScript+Vite SPA/PWA if app-like games/canvas, or Next only if SSR/SEO/accounts needed. Given crawlable landing + interactive routes, Astro islands or React Router + prerender. Tailwind/design tokens, Zustand only if global progress, Dexie/localStorage for local progress, Howler/WebAudio, Canvas/SVG tracing with pointer events, i18n AR/DE with dir switching, content as typed JSON/MDX, Vitest+Playwright+axe, Cloudflare Pages/Workers. Folders: src/app routes, features/{letters,games,writing,stories,teacher}, components, content, assets, audio, styles/tokens, tests. No backend initially; child data local-only by design.

## 12 Roadmap
Phase0.5 live-browser audit (responsive, interactions, network/storage, Lighthouse, asset inventory, screenshots). Phase1 design system + IA/world map + content model. Phase2 shell/home/letters/forms/harakat. Phase3 writing canvas + audio. Phase4 games. Phase5 stories/teacher tools. Phase6 accessibility/perf/PWA/QA/deploy. Gate each phase owner approval.

## Decision needed
Approve Phase0.5 live-browser verification before Phase1; confirm asset/content ownership, target age, teacher vs child primary mode, persistence/accounts, domain/hosting.

## Addendum — parallel functional audit
Taxonomy contradiction 6 worlds/10 sections/all available vs gradual build (Medium). Only ب ت ث animal games linked vs 28-letter promise (Medium). Game controls/back/mute/score not in accessible text (Medium, unverified visually). Register/gender inconsistency MSA/Egyptian/masculine/feminine (Medium). Four forms vs three positions contradiction (Medium). Mixed numeral systems, hangman reference, emoji dependence, football naming/URL mismatch, no visible RAMEZ attribution (Low). Preserve bilingual scaffolding, correct non-connectors/harakat, multi-mode learning, teacher tools, honest OCR disclosure, flag nuance, personalization, stories.
Repo addendum: public, no .gitignore/license/CI, trailing hyphen name, README only "# Ramez-".
