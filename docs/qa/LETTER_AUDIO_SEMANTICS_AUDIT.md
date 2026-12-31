# RAMEZ Letter Audio Semantics Audit (2026-12-31)

Three concepts kept separate: A اِسْمُ الحَرْف (letter name, shown as text), B صَوْتُ الحَرْف (letter sound, NO verified individual recording — no button claims it), C كَلِمَةٌ تَبْدَأُ بِالحَرْف (example word, this is what every original recording pronounces).

Evidence: prior full-audit transcription (faster-whisper small, Arabic) of all 28 recovered audio/letters/NN.wav; Alif says أسد. Original audio unchanged, byte-identical assets, lazy-loaded per letter. Owner listening remains final check for غراب/طائر/دب (ASR phonetic ambiguity noted previously). Letter-name sprite (101s sequential names) segmentation unverified, so no name-audio button was fabricated — missing asset documented, decision required if name/sound recordings are wanted.

UI now states both facts explicitly per letter, e.g. «اسم الحرف: «ألف». التسجيل ينطق كلمة تبدأ بهذا الحرف: «أسد».» / German equivalent. Button: «اسمع كلمة المثال «أسد»» / Beispielwort „أسد“ hören. Activity: «اسمع الكلمة واختر أول حرف».

| # | Glyph | A: Letter name | B: Letter sound recording | C: Example word | Actual recording | Button label | Instruction | Match |
|---|---|---|---|---|---|---|---|---|
|1|ا|ألف (Alif)|— no verified recording|أسد (Löwe)|أسد|«اسمع كلمة المثال «أسد»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|2|ب|باء (Bā)|— no verified recording|بيت (Haus)|بيت|«اسمع كلمة المثال «بيت»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|3|ت|تاء (Tā)|— no verified recording|تفاح (Apfel)|تفاح|«اسمع كلمة المثال «تفاح»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|4|ث|ثاء (Thā)|— no verified recording|ثعلب (Fuchs)|ثعلب|«اسمع كلمة المثال «ثعلب»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|5|ج|جيم (Dschīm)|— no verified recording|جمل (Kamel)|جمل|«اسمع كلمة المثال «جمل»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|6|ح|حاء (Ḥā)|— no verified recording|حصان (Pferd)|حصان|«اسمع كلمة المثال «حصان»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|7|خ|خاء (Khā)|— no verified recording|خبز (Brot)|خبز|«اسمع كلمة المثال «خبز»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|8|د|دال (Dāl)|— no verified recording|دب (Bär)|دب|«اسمع كلمة المثال «دب»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|9|ذ|ذال (Dhāl)|— no verified recording|ذهب (Gold)|ذهب|«اسمع كلمة المثال «ذهب»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|10|ر|راء (Rā)|— no verified recording|رمان (Granatapfel)|رمان|«اسمع كلمة المثال «رمان»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|11|ز|زاي (Zāy)|— no verified recording|زهرة (Blume)|زهرة|«اسمع كلمة المثال «زهرة»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|12|س|سين (Sīn)|— no verified recording|سمك (Fisch)|سمك|«اسمع كلمة المثال «سمك»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|13|ش|شين (Schīn)|— no verified recording|شمس (Sonne)|شمس|«اسمع كلمة المثال «شمس»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|14|ص|صاد (Ṣād)|— no verified recording|صقر (Falke)|صقر|«اسمع كلمة المثال «صقر»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|15|ض|ضاد (Ḍād)|— no verified recording|ضفدع (Frosch)|ضفدع|«اسمع كلمة المثال «ضفدع»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|16|ط|طاء (Ṭā)|— no verified recording|طائر (Vogel)|طائر|«اسمع كلمة المثال «طائر»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|17|ظ|ظاء (Ẓā)|— no verified recording|ظرف (Briefumschlag)|ظرف|«اسمع كلمة المثال «ظرف»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|18|ع|عين (ʿAyn)|— no verified recording|عين (Auge)|عين|«اسمع كلمة المثال «عين»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|19|غ|غين (Ghayn)|— no verified recording|غراب (Rabe)|غراب|«اسمع كلمة المثال «غراب»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|20|ف|فاء (Fā)|— no verified recording|فيل (Elefant)|فيل|«اسمع كلمة المثال «فيل»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|21|ق|قاف (Qāf)|— no verified recording|قمر (Mond)|قمر|«اسمع كلمة المثال «قمر»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|22|ك|كاف (Kāf)|— no verified recording|كتاب (Buch)|كتاب|«اسمع كلمة المثال «كتاب»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|23|ل|لام (Lām)|— no verified recording|ليمون (Zitrone)|ليمون|«اسمع كلمة المثال «ليمون»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|24|م|ميم (Mīm)|— no verified recording|موز (Banane)|موز|«اسمع كلمة المثال «موز»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|25|ن|نون (Nūn)|— no verified recording|نجم (Stern)|نجم|«اسمع كلمة المثال «نجم»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|26|ه|هاء (Hā)|— no verified recording|هلال (Mondsichel)|هلال|«اسمع كلمة المثال «هلال»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|27|و|واو (Wāw)|— no verified recording|وردة (Rose)|وردة|«اسمع كلمة المثال «وردة»»|اسمع الكلمة واختر أول حرف|✅ example-word match|
|28|ي|ياء (Yā)|— no verified recording|يد (Hand)|يد|«اسمع كلمة المثال «يد»»|اسمع الكلمة واختر أول حرف|✅ example-word match|

Regression: e2e/critical-qa.spec.ts asserts for all 28 that the example-word button exists, no «اسمع اسم الحرف/اسمع صوت الحرف» button exists, and the name-vs-example note is visible; unit test asserts Alif example أسد and first-letter mapping for all 28.
