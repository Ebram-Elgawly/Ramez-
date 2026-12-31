# RAMEZ — Germany heritage-language strategy (Phase 1.5)

Status: **owner-approved product identity (2026-12-31); documentation and strategy only.** Phase 1 is implemented and awaiting final owner acceptance. Phase 2 is **not authorized**. No application code, component, dependency, backend, database, or deployment is authorized by this document. The approved stack remains React + TypeScript + Vite + React Router, prepared for Cloudflare Pages.

## Official product identity

> RAMEZ is an Arabic learning platform for children of Arab heritage aged 6–10 who grow up in Germany. It helps them build a meaningful connection with their family language through playful, structured Arabic learning, supported by German explanations and guidance.

RAMEZ is not a generic Arabic-learning platform and does not teach Arabic merely as a foreign school subject. It helps children growing up in Germany develop a meaningful relationship with their Arabic family language.

### Positioning

- **What:** playful, structured Arabic learning for heritage-language children in Germany.
- **Who:** children aged 6–10 of Arab heritage; parents and teachers are secondary users.
- **Problem:** German often dominates school and everyday life, while Arabic exposure, speaking confidence, reading, and writing vary widely by family.
- **Why German support matters:** German explains the task and unfamiliar concepts so the child can spend attention on Arabic, not on decoding instructions.
- **Difference:** ability-based paths, German scaffolding that fades, Modern Standard Arabic literacy, respect for family dialects, everyday life in Germany connected naturally with Arabic family/cultural content, and privacy by design.
- **Long-term outcome:** children who can understand, speak, read, and write Arabic with growing confidence and who experience Arabic as part of their own identity.

### Proposed taglines (not final brand approval)

- German: **„Deutsch hilft verstehen. Arabisch verbindet.“**
- Arabic: **«الألمانية تساعدني أفهم، والعربية تقرّبني من أهلي.»**
- English: **“German helps you understand. Arabic helps you connect.”**

## Core principle

**German is the learning bridge. Arabic is the learning destination.**

German explains; Arabic is heard, spoken, read, written, and used. German support must not replace Arabic exposure or turn every activity into translation. Support is strongest at entry and fades as demonstrated Arabic ability grows.

## Children: different starting points

Primary users are children aged 6–10 living in Germany, usually in a German-speaking environment, with Arabic-speaking parents or family background. A child may:

- be a complete Arabic beginner;
- understand Arabic but rarely speak it;
- speak a family dialect but not read or write Arabic;
- recognize some letters;
- read simple words;
- already read Arabic and want to improve.

Do not assume the same proficiency, that Arabic is spoken at home, or that every family uses the same dialect. Paths are based on demonstrated ability, not age alone.

## Parents

Parents want their child to understand the family language, communicate with relatives, read Arabic, pronounce it correctly, and maintain a heritage connection. A future parent experience should explain what the child is learning, which skills are developing, suitable activities, and how to practise at home through conversation, reading, printable activities, guidance, and optional weekly summaries. These are proposals only: no child accounts, personal-data collection, or implementation is approved. Do not assume every parent is fluent in Modern Standard Arabic.

## Teachers

Teachers may work in Arabic supplementary schools, weekend classes, community programmes, and multilingual settings. They need mixed-proficiency support, classroom-friendly activities, clear objectives, and reusable materials. Do not assume every teacher is fluent in Modern Standard Arabic. Teacher tools must remain separate from the child experience and must not expose child data.

## German-supported Arabic learning

- **Letters:** show ب, explain in German “Das ist der Buchstabe Bā.”, then practise بَ — بُ — بِ with Arabic audio and production.
- **Vocabulary:** بيت with German *Haus*, then هذا بيت. and, only as support, “Das ist ein Haus.”
- **Listening:** Arabic audio is primary; German instructions say what to listen for.
- **Reading:** Arabic text is primary; German clarifies selected unfamiliar vocabulary, not every word automatically.
- **Stories:** Arabic remains primary; German may provide a short introduction, difficult-vocabulary help, comprehension guidance, and parent-facing explanation.

Instruction language, feedback, and scaffolding should be tagged in content so support can fade by profile and demonstrated ability.

## Modern Standard Arabic and family dialects

- Modern Standard Arabic (MSA / الفصحى) is the foundation for reading, writing, educational content, and formal pronunciation.
- Family dialects—including Egyptian, Levantine, Syrian, Lebanese, Iraqi, Palestinian, and others—are valuable parts of the child's linguistic background, never incorrect or inferior.
- Explain everyday-versus-formal differences only when educationally useful.
- Do not mix dialects randomly within one activity and do not treat one dialect as representing every Arab family.
- Later phases may add clearly labelled, optional dialect notes or audio after owner approval, content review, and rights verification. No dialect-specific audio or content is implemented or approved now.

## Learning profiles

Profiles are ability-based and freely switchable; ages are guidance, not restrictions.

### Discover — primarily ages 6–7
First letters, sounds, pronunciation, basic vocabulary, audio-first learning, visual recognition, and simple interaction. German gives clear instructions; reading load stays minimal.

### Build — primarily ages 8–9
Connecting letters, simple-word reading, vocabulary, basic sentences, listening comprehension, and writing practice. Arabic exposure increases and German scaffolding begins to fade.

### Explore — primarily age 10
Reading comprehension, longer stories, vocabulary expansion, independent learning, more complex sentences, and meaningful language use. German explanations become less necessary as proficiency develops.

## Seven learning worlds

| World | Arabic objective | German support | Proficiency / age guidance | Listening / reading / writing | Adult support and future direction |
|---|---|---|---|---|---|
| Letters | Recognize and pronounce 28 letters and forms, including six non-connectors | Names, instructions, sound contrasts | Discover entry; all profiles review | Listen and say; recognize; optional tracing link | Parent letter practice; verified audio and examples |
| Sounds & Harakat | Hear and produce vowels/marks and sound patterns | Explain what changes and what to listen for | Discover–Build | Listen first; read marked syllables; write selected forms | Teacher minimal-pair sets; dialect notes later, clearly labelled |
| Words | Build vocabulary and connect letters into meaningful words | Glosses for new words, fading with mastery | Build core; Discover picture words; Explore expansion | Hear, read, assemble, and write words | Home vocabulary themes from life in Germany and family life |
| Writing Studio | Form letters/words with correct direction and sequence | Short task guidance and encouragement | Discover tracing to Explore independent writing | Audio prompts; read model; write on canvas/paper | Printable practice; no handwriting upload or external recognition without separate approval |
| Games | Practise recognition, vocabulary, listening, and comprehension playfully | Rules and feedback, increasingly Arabic | All profiles with difficulty by ability | Mix by game; avoid speed/public ranking pressure | Classroom modes; reusable sets without child accounts |
| Stories | Understand connected Arabic, vocabulary, and cultural/family connection | Introduction, selected glosses, comprehension and parent guidance | Discover short/audio-led to Explore longer texts | Listen and read; retell/write responses later | Parent co-reading prompts; verified text/audio rights required |
| Listening | Understand Arabic words, sentences, and everyday communication | Task instructions and optional clarification after listening | All profiles, progressive length/complexity | Listen primary; read transcript only as staged support; optional dictation later | Family conversation prompts; speaker/dialect labelling if added |

Everyday vocabulary should reflect children's lives in Germany—family, home, school, friends, food, animals, colours, numbers, routines, emotions, weather, and transport—without replacing Arabic cultural content. Both parts of the child's life should connect naturally.

## Germany, privacy, and compliance context

Confirmed Phase 1 technical measures are limited to the implemented frontend foundation: no backend, database, child accounts, analytics/tracking, cloud image upload, or handwriting transmission was added. That is not a claim of GDPR/DSGVO compliance.

Open decisions include progress persistence, any photo feature, handwriting recognition, asset/audio rights, legal pages, domain/hosting, and whether any future feature creates personal-data processing. Professional legal review is required for GDPR/DSGVO, children's privacy, parental expectations, German privacy documentation, cookies/technologies actually used, accessibility duties, and educational-platform requirements. This document does not invent legal requirements or guarantees.

Authoritative starting points for that review include the GDPR text and German supervisory guidance; citations must be checked at review time rather than treated as legal advice here: Regulation (EU) 2016/679, especially Articles 5, 6, 8, 12–14, 25, and 32, and guidance from the competent German data-protection authorities.

## Readiness

Phase 1 foundation is implemented and awaiting final owner acceptance. Phase 2 readiness depends on owner acceptance plus decisions on verified Arabic content/audio rights, German scaffolding depth by profile, dialect-note scope, parent/teacher scope, progress persistence, photo/OCR exclusion or approval, legal review, and domain/deployment. Phase 2 must not start without explicit owner approval.
