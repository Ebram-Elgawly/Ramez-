# RAMEZ Animation Production Plan

## Status: real animation NOT complete. Blocker: video generation returned `403 video_daily_budget_exhausted` (weekly limit). No MP4/WebM/Lottie/Rive asset exists; current hero motion is CSS only and must not be called character animation.

## Format truth table
| Format | Genuinely deliverable now? | Use |
|---|---|---|
| Static WebP/PNG | Yes | fallbacks, cards |
| CSS transforms | Yes | UI feedback only — not character animation |
| AI video MP4/WebM | Blocked by limit; retry after reset | Jamal idle/welcome/success loops (muted, reduced-motion fallback poster) |
| Lottie JSON | No authoring pipeline/tool verified here | only if a real Lottie file is produced externally |
| Rive | No .riv production verified here | interactive states only with a real Rive file |
| Sprite sheet | Possible from generated frames | only if frames keep identical character; flicker = reject |

## Production order (after Jamal master sheet is owner-approved AND video limit resets)
1. Idle (breathe/blink, seamless loop) 2. Welcome wave (head/neck + ear movement, quadruped) 3. Success/celebration 4. Encouragement 5. Thinking 6. Listening, reading, rest, walking.
Each: same approved Jamal, no anatomy drift/flicker, poster fallback, `prefers-reduced-motion` static, lazy-loaded, never autoplay audio, WebM+MP4, alpha only if truly supported.
World animations follow the same gate per world; do not batch-generate before Jamal approval.
