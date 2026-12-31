# RAMEZ Master Phase B — Design System & Homepage Restoration

Branch: feature/master-phase-b-homepage (based on fix/letters-instruction-audio-match 17618ba, preserving approved Letters instruction fix; includes Master Phase A audit doc)
Production: NOT merged, NOT deployed. Preview via Cloudflare Pages branch deployment.

Implemented: original-inspired sky hero (clouds, stars, rainbow), vocalized Arabic headline «مَرْحَبًا بِكَ يَا بَطَلَ الْعَرَبِيَّةِ!» with German eyebrow, CTA «ابدأ المغامرة», ٢٨ حرفًا/7 عوالم chips, local progress strip (discovered letters from ramez-progress-v1, honest count), Jamal camel as main companion (original SVG recreation — no standalone legacy Jamal artwork was recovered) + Rami as secondary helper badge, dual AR/DE world-card titles, letters progress on world card, Discover/Build/Explore selector preserved, progression section preserved.
Assets reused: none new; original letter audio untouched. Third-party images not used.
Tests: typecheck pass, Vitest 7/7, build pass, Playwright 19/19 (responsive 320–1920, axe, RTL/LTR, language persistence, scroll restoration, Letters audio/activity).
Limitations: exact original palette/fonts NOT VERIFIED pixel-level (approximation from Phase A); six worlds still foundation pages (Phase D); Safari/real devices/screen readers untested.
Next: owner review of Preview, then Phase C/D per roadmap. Merge/deploy only on explicit approval.
