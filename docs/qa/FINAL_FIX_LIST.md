# FINAL_FIX_LIST — RAMEZ (central, fix at final phase)
| ID | Severity | World/Component | Description | Reproduction | Suggested fix | Blocks? |
|---|---|---|---|---|---|---|
| F1 | P2 | Sounds/Audio assets | No verified isolated letter-sound or haraka recordings; example-word recordings used and labelled honestly; harakat cards visual only | Open /worlds/sounds, read honesty note; harakat cards have no play button | Record/verify isolated sounds + harakat with owner approval, then add labelled controls | No |
| F2 | P2 | Assets/Bundle | Base64 audio/image bundles large (GitHub tooling text-only) | npm run build, inspect dist asset sizes | Move media to binary files/Git LFS + lazy URLs before production | No |
| F3 | P3 | QA coverage | Safari, real iPhone/Android, VoiceOver/NVDA untested | N/A — coverage gap | Device/browser QA pass in final phase | No |
| F4 | P2 | Worlds | Stories/Listening still honest foundation pages (Words 2.3, Writing 2.4, Games 2.5 implemented) | Visit each /worlds/* route | Implement per roadmap, one world per phase | No |
| F5 | P3 | Visual identity | Jamal Concept A refined but not owner-approved/integrated; logo not production vector | Review Jamal sheets + visual quality gate docs | Owner approval, then integrate approved assets only | No |
| F6 | P3 | Animation | Real Jamal animation blocked by video-generation limit; CSS motion only, not claimed as animation | Animation production plan doc | Produce after limit renews + Jamal approval | No |
| F7 | P3 | Words/Assets | Word visuals are emoji supports, not original illustrations; رمان/تفاح and قمر/هلال share emoji (choices deduplicate emoji) | Open /worlds/words | Integrate approved original illustrations when Jamal/visual identity approved | No |
| F8 | P2 | Words/Audio | 5 original school words (قلم، دفتر، باب، كرسي، حقيبة) have no verified isolated recording; shown without audio button | Open /worlds/words, filter المدرسة | Record/verify with owner approval, then add labelled controls | No |
| F9 | P3 | Writing | No verified per-letter stroke-order animation; guide glyph only, no animated stroke path | Open /worlds/writing trace activity | Author/verify stroke-order paths with owner approval, then animate guide | No |
| F10 | P3 | Games/Legacy assets | Legacy flag/landmark/people images and animal-game artwork not reused: rights unverified; games use verified letters/words + emoji supports (F7) | Open /worlds/games; compare Phase A game inventory | Verify rights or integrate approved original illustrations, then restore flag/animal games | No |
