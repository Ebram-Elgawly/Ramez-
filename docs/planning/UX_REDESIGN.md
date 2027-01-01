# UX redesign batch (feat/ux-redesign, based on feat/games-city b03564d)

## Visual audit findings (before screenshots in docs/screenshots/ux/before-*)
- Mobile header wrapped to 3 rows and clipped the nav («للكبار» cut off).
- Home hero was text-heavy; primary CTA only scrolled to worlds instead of playing.
- No single clear next step; progress buried in hero.
- Games city opened with a long intro + count card before the first game;
  all 15 folder cards looked identical, crocodile not distinguished.
- Catch game: one speed for ages 6–10, no sound feedback, weak celebration.

## UX decisions
- Bottom tab bar on phones (home / letters / games / adults), compact 1-row
  header, stars pill (local progress) always visible, no pressure mechanics.
- Home: primary CTA plays the crocodile game immediately; one clear
  "next step" card (continue letters if in progress, else crocodile);
  journey strip (letters → sounds → stories → games city).
- Games city: crocodile featured hero card first (old-site order kept),
  colourful folder cards, short intro, whole card is the tap target (≥56px).
- Game folder pages share a tinted header system; back link kept.
- Design system v2 in src/design/ux.css: tokens, 3D-press buttons,
  hover/focus/pressed states, page-enter + rise-in transitions,
  reduced-motion respected (media query + in-app setting).

## Framework choice (measured)
- Motion (Framer Motion successor) evaluated: +101 kB raw / +37 kB gzip on
  the main bundle even with LazyMotion — rejected for a kids' site on
  mid-range phones; CSS transitions cover page/card motion at 0 kB.
- GSAP 3: adopted, lazy-loaded only inside the catch game
  (69.99 kB raw / 27.30 kB gzip chunk) for celebration timelines
  (hunter hop, bubble pop). Never loaded on home/worlds.
- canvas-confetti: adopted, lazy (10.50 kB / 4.18 kB gzip) for the
  end-of-round celebration, disabled in calm/reduced-motion mode.
- PixiJS/Phaser: rejected this batch — current SVG/CSS scene is accessible
  (real buttons, keyboard, aria-live); canvas engine would need a parallel
  a11y layer. Revisit if games grow physics-heavy.
- Sound: original WebAudio tones (shoot/hit/miss/win), mute toggle, no assets.
- Main bundle: 352.54 kB / 113.44 kB gzip → 354.88 kB / 113.98 kB gzip.
- Catch game: 3 speed levels (🐢/🐦/🚀), combo streak, particle bursts,
  light scene shake on hit, confetti + GSAP celebration.

## Remaining for next batch
- Licensed self-hosted Arabic font; heroes drag-to-shoot + pitch scene;
  picture-letter/guesser/flags animation; letter-name WAV; visual parity
  screenshots vs old site; legal/privacy + custom domain.
