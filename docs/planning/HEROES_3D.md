# أبطال الحروف 3D

- Engine: Three.js, lazy-loaded only inside the heroes game
  (`React.lazy` in `LegacyActivitiesPage`), so the main bundle is unchanged.
- Measured chunk: `Heroes3D` ≈ 560.66 kB raw / 140.70 kB gzip
  (Vite build output, 2027-01-01). Loaded once when the game opens.
- Scene: striped pitch with line markings, sky/clouds/sun/hills/trees,
  three 3D goals with posts, crossbar, netting and letter-form signs,
  a child seen from behind in an orange jersey who kicks, and a patterned
  football with shadows and directional lighting.
- Controls: drag from the ball with mouse/touch — horizontal drag steers,
  upward drag adds height, drag length sets power; a dotted predicted
  trajectory and a power meter show the aim. Release shoots.
- Physics: gravity, ball spin, ground bounce/roll, post deflection,
  net shake on a goal. Drag direction/power genuinely change the outcome.
- Accessibility: goal buttons shoot into a chosen goal (keyboard friendly),
  aria-live messages, calm/reduced-motion shortens animations, DPR capped
  at 1.6, rendering pauses while the tab is hidden, no external assets
  (CSP unchanged; all textures are generated on canvas).
