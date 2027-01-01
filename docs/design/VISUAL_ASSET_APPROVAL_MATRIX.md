# Visual Asset Approval Matrix

| Asset (source file) | Format / dimensions / size | Integrated | Verdict |
|---|---|---|---|
| `media-generation-original-premium-3d-animated-c-0-a50a81e6-f16e-4bd2-9ba5-6e94c7cbb8c0.webp` (Jamal sheet, 7 poses) | WebP RGB, 1792×1344, 477,578 B | No (reference only) | **REJECTED as master reference** |
| `media-generation-original-premium-3d-animated-c-0-a964a69f-b96b-474b-b9b0-4835d4cb2a67.webp` (hero) | WebP RGB, 2288×1088, 502,096 B | Yes, base64 in `src/assets/hero.ts` (669,514 B) | **NEEDS CORRECTION** |
| `media-generation-seven-separate-premium-3d-stor-0-3dd4793e-ff34-47d8-9d89-7d8b6d1b99b6.webp` (worlds) | WebP RGB, 1600×1600, 816,348 B | Yes, base64 in `src/assets/worlds.ts` (1,088,516 B) | **NEEDS CORRECTION** |
| `media-generation-ramez-logo-icon-0-18e93fcb-0386-46f3-94ce-36e353e2c54c.webp` (logo) | WebP RGB, 1600×1600, 106,726 B, **no alpha** | Yes, base64 in `src/assets/logo.ts` (142,354 B) | **NEEDS CORRECTION — not production logo** |

| Pose/asset | Classification | Reason |
|---|---|---|
| Jamal sheet: waving, reading, celebrating, thinking, listening, writing, sleeping | Rejected (all 7) | Bipedal teddy anatomy, fingered paws, no hump/neck |
| Hero Jamal (quadruped) | Needs correction | Camel-readable but differs from sheet; embedded pseudo-Arabic letterforms are decorative gibberish-like — regenerate without embedded text, render letters in UI |
| Hero Rami (bird + cap) | Rejected | Replaces established letter-ر Rami without approval |
| Worlds sheet camels (7 panels) | Needs correction | Quadruped but scarf missing/saddle added, tiny, one sheet not per-world files |
| Logo icon | Needs correction | Raster only, no alpha/SVG/variants; pointy ears |
| Favicon | Not updated | Still old `public/favicon.svg` |
| Animations | Blocked | `403 video_daily_budget_exhausted`; CSS motion only |
