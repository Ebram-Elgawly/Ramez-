# Phase 2 — Learning Engine + Letters World

Implemented: reusable ActivityShell/ChoiceActivity, local-only progress (`ramez-progress-v1`, no names/accounts/backend/analytics), Discover/Build/Explore option counts 3/4/6, all 28 letters in order, four forms, six non-connectors, Arabic/German examples, listen-and-choose activity with hints/retry/completion.
Original audio: 28 recovered WAV recordings (`audio/letters/01.wav`–`28.wav`) integrated byte-for-byte as lazy-loaded data modules because the GitHub snapshot connector is UTF-8-only; each loads only when played. Source archive remains in private `RAMEZ-legacy-recovery`.
Not integrated: third-party/unverified illustrations, flags, landmarks, people photos. Other six worlds remain foundational.
Tests: typecheck pass; Vitest 6/6; production build pass; Playwright 19/19 including letters audio/activity/progress, axe, responsive overflow, RTL/LTR.
Deployment: not intentionally deployed; pushed to a feature branch to avoid Cloudflare Pages production auto-deploy from `main`, pending owner review/merge approval.
