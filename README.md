# RAMEZ
Premium, bilingual Arabic/German interactive learning experience for children aged 6–10 (owner-approved target audience; secondary: teachers, parents, educational supervisors), rebuilding the educational value of https://arabic-letters-kids.higgsfield.app/ in our own codebase.

Status: **Phase 1 application foundation implemented and awaiting final owner acceptance; not deployed.** React + TypeScript + Vite + React Router, Arabic RTL/German LTR, Discover/Build/Explore levels, design tokens, seven world foundation routes, separate adults area, accessibility/comfort settings, Vitest + Playwright/axe checks. Full learning activities begin only after explicit Phase 2 approval. See [Phase 1 implementation report](docs/planning/PHASE_1_IMPLEMENTATION_REPORT.md).

Run locally: `npm install`, `npm run dev`. Verify: `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`. Cloudflare Pages preparation: build command `npm run build`, output `dist`, SPA fallback and baseline headers in `public/`; no production deployment has been made.

Start here: [Documentation index](docs/README.md) · [Decisions](docs/planning/PHASE_0_75_DECISIONS.md) · [Roadmap](docs/planning/DEVELOPMENT_ROADMAP.md) · [Architecture](docs/architecture/PROPOSED_ARCHITECTURE.md) · [Target audience & UX strategy](docs/planning/TARGET_AUDIENCE_AND_UX_STRATEGY.md) · [Phase 1 specification](docs/planning/PHASE_1_SPECIFICATION.md) · [Phase 1 report](docs/planning/PHASE_1_IMPLEMENTATION_REPORT.md)

Principles: preserve learning value; children's privacy by design (no child accounts, no external transmission of children's personal data, no cloud photos initially); accessibility and mobile first; honest status — proposed decisions are not approved decisions.
License: no open-source license has been granted. All rights reserved pending an owner decision; see decisions doc.


## Phase 1.5 product identity (owner-approved)

RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance. **German is the learning bridge. Arabic is the learning destination.** Modern Standard Arabic is the literacy foundation; family dialects are respected, never treated as incorrect. See [GERMANY_HERITAGE_LANGUAGE_STRATEGY.md](docs/planning/GERMANY_HERITAGE_LANGUAGE_STRATEGY.md). Phase 1 is implemented and awaiting final owner acceptance; Phase 2 remains unauthorized. Unresolved privacy, copyright, persistence, photo, OCR, legal, and deployment decisions remain open.
