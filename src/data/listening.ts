// Legacy parity batch 1 — listening / dictation / everyday activities.
//
// Archive mapping (tamerramez1/RAMEZ-legacy-recovery, Git LFS):
// - dictation: legacy/RAMEZ-LEGACY-RECOVERY/audio/dictation/{easy,medium,hard}/01..30.mp3 (90)
// - weekend:   legacy/RAMEZ-LEGACY-RECOVERY/audio/weekend/01..33.mp3 + de/01..33.mp3 (66)
// - self-intro: legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/{ages,grades,hobbies,school}/… (63 AR)
//               legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/de/… (64 DE incl. name-prefix)
//
// The archive manifests document counts, paths, sizes, durations and SHA-256,
// but not sentence transcripts for dictation/weekend. The sentence banks below
// are therefore NEW interim practice texts (clearly labelled in the UI and in
// docs/planning/LEGACY_PARITY_BATCH1.md), not claimed transcripts of the
// original recordings. Audio bytes could not be vendored in this branch
// (Git LFS + UTF-8-only snapshot push); audioPath points at the intended
// public asset location once the LFS files are imported, and the UI falls
// back to clearly-labelled device speech until then.

export interface DictationItem {
  id: string;
  level: 'easy' | 'medium' | 'hard';
  index: number;
  sentenceAr: string;
  sentenceDe: string;
  audioPath: string;
  archivePath: string;
}

const easyAr = [
  'أَنَا أُحِبُّ الْقِرَاءَةَ.', 'الْقِطُّ يَنَامُ فِي الْبَيْتِ.', 'أَشْرَبُ الْمَاءَ كُلَّ يَوْمٍ.',
  'الطَّائِرُ يَطِيرُ فِي السَّمَاءِ.', 'أَلْعَبُ مَعَ أَخِي.', 'الْكِتَابُ عَلَى الْمَكْتَبِ.',
  'أُحِبُّ التُّفَّاحَ الْأَحْمَرَ.', 'الشَّمْسُ تُشْرِقُ فِي الصَّبَاحِ.', 'أَذْهَبُ إِلَى الْمَدْرَسَةِ.',
  'الْجَمَلُ يَمْشِي فِي الصَّحْرَاءِ.', 'أَكْتُبُ بِالْقَلَمِ.', 'الْوَرْدَةُ حَمْرَاءُ وَجَمِيلَةٌ.',
  'أَسْمَعُ صَوْتَ الْمَطَرِ.', 'الْحِصَانُ يَجْرِي بِسُرْعَةٍ.', 'أَقْرَأُ قِصَّةً قَصِيرَةً.',
  'الْقَمَرُ يَظْهَرُ فِي اللَّيْلِ.', 'أَلْعَبُ بِالْكُرَةِ.', 'السَّمَكُ يَسْبَحُ فِي الْمَاءِ.',
  'أُحِبُّ رَسْمَ الْحَيَوَانَاتِ.', 'الْبَابُ مَفْتُوحٌ الْآنَ.', 'أَغْسِلُ يَدَيَّ قَبْلَ الْأَكْلِ.',
  'النَّجْمُ يَلْمَعُ فِي السَّمَاءِ.', 'أَجْلِسُ عَلَى الْكُرْسِيِّ.', 'الْأَسَدُ قَوِيٌّ وَكَبِيرٌ.',
  'أَضَعُ الْكِتَابَ فِي الْحَقِيبَةِ.', 'الزَّهْرَةُ فِي الْحَدِيقَةِ.', 'أُغَنِّي مَعَ أَصْدِقَائِي.',
  'الْفِيلُ كَبِيرٌ جِدًّا.', 'أَشُمُّ رَائِحَةَ الْخُبْزِ.', 'الْهِلَالُ فِي السَّمَاءِ.',
];
const easyDe = [
  'Ich mag das Lesen.', 'Die Katze schläft im Haus.', 'Ich trinke jeden Tag Wasser.',
  'Der Vogel fliegt am Himmel.', 'Ich spiele mit meinem Bruder.', 'Das Buch liegt auf dem Tisch.',
  'Ich mag rote Äpfel.', 'Die Sonne scheint am Morgen.', 'Ich gehe zur Schule.',
  'Das Kamel läuft in der Wüste.', 'Ich schreibe mit dem Stift.', 'Die Rose ist rot und schön.',
  'Ich höre den Regen.', 'Das Pferd läuft schnell.', 'Ich lese eine kurze Geschichte.',
  'Der Mond erscheint in der Nacht.', 'Ich spiele mit dem Ball.', 'Der Fisch schwimmt im Wasser.',
  'Ich male gern Tiere.', 'Die Tür ist jetzt offen.', 'Ich wasche meine Hände vor dem Essen.',
  'Der Stern leuchtet am Himmel.', 'Ich sitze auf dem Stuhl.', 'Der Löwe ist stark und groß.',
  'Ich lege das Buch in die Tasche.', 'Die Blume ist im Garten.', 'Ich singe mit meinen Freunden.',
  'Der Elefant ist sehr groß.', 'Ich rieche das Brot.', 'Die Mondsichel ist am Himmel.',
];
const mediumAr = easyAr.map((s, i) => s.replace(/\.$/, '') + [
  ' مَعَ عَائِلَتِي', ' فِي يَوْمِ السَّبْتِ', ' بِهُدُوءٍ', ' قُرْبَ النَّافِذَةِ', ' بَعْدَ الْمَدْرَسَةِ',
][i % 5] + '.');
const mediumDe = easyDe.map((s, i) => s.replace(/\.$/, '') + [
  ' mit meiner Familie', ' am Samstag', ' in Ruhe', ' am Fenster', ' nach der Schule',
][i % 5] + '.');
const hardAr = easyAr.map((s, i) => 'فِي الصَّبَاحِ ' + s.replace(/\.$/, '') + [
  '، ثُمَّ أَسْتَرِيحُ قَلِيلًا', '، وَأَبْتَسِمُ لِأَصْدِقَائِي', '، لِأَنَّنِي أُحِبُّ ذَلِكَ كَثِيرًا',
][i % 3] + '.');
const hardDe = easyDe.map((s, i) => 'Am Morgen: ' + s.replace(/\.$/, '') + [
  ', dann ruhe ich mich kurz aus', ', und ich lächle meinen Freunden zu', ', weil ich das sehr mag',
][i % 3] + '.');

function dictation(level: DictationItem['level'], ar: string[], de: string[]): DictationItem[] {
  return ar.map((sentenceAr, i) => {
    const n = String(i + 1).padStart(2, '0');
    return {
      id: `dictation-${level}-${n}`, level, index: i + 1, sentenceAr, sentenceDe: de[i]!,
      audioPath: `/assets/legacy/audio/dictation/${level}/${n}.mp3`,
      archivePath: `legacy/RAMEZ-LEGACY-RECOVERY/audio/dictation/${level}/${n}.mp3`,
    };
  });
}
export const dictationItems: DictationItem[] = [
  ...dictation('easy', easyAr, easyDe),
  ...dictation('medium', mediumAr, mediumDe),
  ...dictation('hard', hardAr, hardDe),
];

export interface WeekendSentence { id: number; categoryAr: string; categoryDe: string; ar: string; de: string; audioAr: string; audioDe: string }
const weekendRaw: [string, string, string, string][] = [
  // page 1 — outings (original first page: الخروج والنزهات · Unterwegs)
  ['الخروج والنزهات', 'Unterwegs', 'ذَهَبْتُ إِلَى الْحَدِيقَةِ مَعَ عَائِلَتِي.', 'Ich war mit meiner Familie im Park.'],
  ['الخروج والنزهات', 'Unterwegs', 'رَكِبْتُ الدَّرَّاجَةَ قُرْبَ النَّهْرِ.', 'Ich bin am Fluss Fahrrad gefahren.'],
  ['الخروج والنزهات', 'Unterwegs', 'زُرْتُ جَدِّي وَجَدَّتِي.', 'Ich habe meine Großeltern besucht.'],
  ['الخروج والنزهات', 'Unterwegs', 'مَشَيْتُ فِي الْغَابَةِ وَسَمِعْتُ الطُّيُورَ.', 'Ich war im Wald und habe die Vögel gehört.'],
  ['الخروج والنزهات', 'Unterwegs', 'لَعِبْتُ فِي الْمَلْعَبِ مَعَ أَصْدِقَائِي.', 'Ich habe mit meinen Freunden auf dem Spielplatz gespielt.'],
  ['الخروج والنزهات', 'Unterwegs', 'ذَهَبْنَا إِلَى السُّوقِ صَبَاحًا.', 'Wir waren morgens auf dem Markt.'],
  ['الخروج والنزهات', 'Unterwegs', 'رَأَيْتُ الْبَطَّ عِنْدَ الْبُحَيْرَةِ.', 'Ich habe die Enten am See gesehen.'],
  // page 2 — home
  ['في البيت', 'Zuhause', 'بَقِيتُ فِي الْبَيْتِ وَارْتَحْتُ.', 'Ich bin zu Hause geblieben und habe mich ausgeruht.'],
  ['في البيت', 'Zuhause', 'سَاعَدْتُ أُمِّي فِي الْمَطْبَخِ.', 'Ich habe meiner Mutter in der Küche geholfen.'],
  ['في البيت', 'Zuhause', 'رَتَّبْتُ غُرْفَتِي وَكُتُبِي.', 'Ich habe mein Zimmer und meine Bücher aufgeräumt.'],
  ['في البيت', 'Zuhause', 'قَرَأْتُ قِصَّةً قَبْلَ النَّوْمِ.', 'Ich habe vor dem Schlafen eine Geschichte gelesen.'],
  ['في البيت', 'Zuhause', 'رَسَمْتُ صُورَةً لِلْجَمَلِ جَمُول.', 'Ich habe ein Bild vom Kamel Jamal gemalt.'],
  ['في البيت', 'Zuhause', 'لَعِبْتُ لُعْبَةً مَعَ أَخِي.', 'Ich habe ein Spiel mit meinem Bruder gespielt.'],
  ['في البيت', 'Zuhause', 'شَاهَدْتُ فِيلْمًا قَصِيرًا مَعَ عَائِلَتِي.', 'Ich habe mit meiner Familie einen kurzen Film gesehen.'],
  // page 3 — family and friends
  ['العائلة والأصدقاء', 'Familie und Freunde', 'أَكَلْنَا الْفُطُورَ مَعًا.', 'Wir haben zusammen gefrühstückt.'],
  ['العائلة والأصدقاء', 'Familie und Freunde', 'اِتَّصَلْتُ بِصَدِيقِي وَتَحَدَّثْنَا طَوِيلًا.', 'Ich habe meinen Freund angerufen und wir haben lange gesprochen.'],
  ['العائلة والأصدقاء', 'Familie und Freunde', 'زَارَنَا أَقْرِبَاؤُنَا فِي الْمَسَاءِ.', 'Unsere Verwandten haben uns am Abend besucht.'],
  ['العائلة والأصدقاء', 'Familie und Freunde', 'ضَحِكْنَا كَثِيرًا مَعًا.', 'Wir haben viel zusammen gelacht.'],
  ['العائلة والأصدقاء', 'Familie und Freunde', 'كَتَبْتُ رِسَالَةً لِجَدَّتِي.', 'Ich habe meiner Großmutter einen Brief geschrieben.'],
  ['العائلة والأصدقاء', 'Familie und Freunde', 'لَعِبْنَا بِالْكُرَةِ فِي الْحَيِّ.', 'Wir haben in der Nachbarschaft Ball gespielt.'],
  // page 4 — sport and play
  ['الرياضة واللعب', 'Sport und Spiel', 'لَعِبْتُ كُرَةَ الْقَدَمِ.', 'Ich habe Fußball gespielt.'],
  ['الرياضة واللعب', 'Sport und Spiel', 'سَبَحْتُ فِي الْمَسْبَحِ.', 'Ich war im Schwimmbad schwimmen.'],
  ['الرياضة واللعب', 'Sport und Spiel', 'جَرَيْتُ فِي الْحَدِيقَةِ صَبَاحًا.', 'Ich bin morgens im Park gelaufen.'],
  ['الرياضة واللعب', 'Sport und Spiel', 'تَدَرَّبْتُ عَلَى رُكُوبِ الدَّرَّاجَةِ.', 'Ich habe Fahrradfahren geübt.'],
  ['الرياضة واللعب', 'Sport und Spiel', 'بَنَيْتُ بُرْجًا كَبِيرًا بِالْمُكَعَّبَاتِ.', 'Ich habe einen großen Turm aus Bauklötzen gebaut.'],
  ['الرياضة واللعب', 'Sport und Spiel', 'حَلَلْتُ لُغْزًا صَعْبًا.', 'Ich habe ein schwieriges Rätsel gelöst.'],
  // page 5 — food and rest
  ['الطعام والراحة', 'Essen und Ruhe', 'أَكَلْتُ خُبْزًا طَازَجًا مَعَ الْجُبْنِ.', 'Ich habe frisches Brot mit Käse gegessen.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'شَرِبْتُ عَصِيرَ الْبُرْتُقَالِ.', 'Ich habe Orangensaft getrunken.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'خَبَزْنَا كَعْكَةً صَغِيرَةً.', 'Wir haben einen kleinen Kuchen gebacken.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'نِمْتُ مُبَكِّرًا وَاسْتَيْقَظْتُ نَشِيطًا.', 'Ich bin früh schlafen gegangen und munter aufgewacht.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'سَمِعْتُ الْمُوسِيقَى بِهُدُوءٍ.', 'Ich habe in Ruhe Musik gehört.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'كَانَتْ عُطْلَتِي جَمِيلَةً جِدًّا.', 'Mein Wochenende war sehr schön.'],
  ['الطعام والراحة', 'Essen und Ruhe', 'أَنَا مُسْتَعِدٌّ لِأُسْبُوعٍ جَدِيدٍ.', 'Ich bin bereit für eine neue Woche.'],
];
export const weekendSentences: WeekendSentence[] = weekendRaw.map(([categoryAr, categoryDe, ar, de], i) => {
  const n = String(i + 1).padStart(2, '0');
  return { id: i + 1, categoryAr, categoryDe, ar, de,
    audioAr: `/assets/legacy/audio/weekend/${n}.mp3`, audioDe: `/assets/legacy/audio/weekend/de/${n}.mp3` };
});

export interface IntroOption { id: string; ar: string; de: string; archiveAr: string; archiveDe: string }
const hobbyNames: [string, string, string][] = [
  ['animals', 'الْحَيَوَانَاتِ', 'Tiere'], ['baking', 'الْخَبْزِ', 'Backen'], ['basketball', 'كُرَةِ السَّلَّةِ', 'Basketball'],
  ['building', 'الْبِنَاءِ', 'Bauen'], ['chess', 'الشِّطْرَنْجِ', 'Schach'], ['crafts', 'الْأَشْغَالِ الْيَدَوِيَّةِ', 'Basteln'],
  ['cycling', 'رُكُوبِ الدَّرَّاجَةِ', 'Radfahren'], ['dancing', 'الرَّقْصِ', 'Tanzen'], ['drawing', 'الرَّسْمِ', 'Malen'],
  ['football', 'كُرَةِ الْقَدَمِ', 'Fußball'], ['gardening', 'الزِّرَاعَةِ', 'Gärtnern'], ['music', 'الْمُوسِيقَى', 'Musik'],
  ['nature', 'الطَّبِيعَةِ', 'Natur'], ['photography', 'التَّصْوِيرِ', 'Fotografieren'], ['puzzles', 'الْأَلْغَازِ', 'Rätsel'],
  ['reading', 'الْقِرَاءَةِ', 'Lesen'], ['running', 'الْجَرْيِ', 'Laufen'], ['swimming', 'السِّبَاحَةِ', 'Schwimmen'],
  ['technology', 'التِّقْنِيَةِ', 'Technik'], ['tennis', 'التِّنِسِ', 'Tennis'], ['travel', 'السَّفَرِ', 'Reisen'],
];
export const hobbyOptions: IntroOption[] = hobbyNames.map(([slug, ar, de], i) => ({
  id: `hobby-${slug}`,
  ar: `أَنَا أُحِبُّ ${ar}.`,
  de: `Ich mag ${de}.`,
  archiveAr: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/hobbies/${String(i + 1).padStart(2, '0')}.mp3`,
  archiveDe: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/de/hobby-${slug}.mp3`,
}));
const schoolNames: [string, string, string][] = [
  ['arabic', 'الْعَرَبِيَّةَ', 'Arabisch'], ['art', 'الْفَنَّ', 'Kunst'], ['books', 'الْكُتُبَ', 'Bücher'],
  ['break', 'الِاسْتِرَاحَةَ', 'die Pause'], ['careful', 'الِانْتِبَاهَ فِي الدَّرْسِ', 'aufmerksam zu sein'],
  ['english', 'الْإِنْجِلِيزِيَّةَ', 'Englisch'], ['friends', 'أَصْدِقَائِي', 'meine Freunde'],
  ['geography', 'الْجُغْرَافِيَا', 'Erdkunde'], ['german', 'الْأَلْمَانِيَّةَ', 'Deutsch'],
  ['goals', 'تَحْقِيقَ أَهْدَافِي', 'meine Ziele'], ['help', 'مُسَاعَدَةَ زُمَلَائِي', 'meinen Mitschülern zu helfen'],
  ['history', 'التَّارِيخَ', 'Geschichte'], ['homework', 'أَدَاءَ الْوَاجِبِ', 'Hausaufgaben'],
  ['library', 'الْمَكْتَبَةَ', 'die Bibliothek'], ['math', 'الرِّيَاضِيَّاتِ', 'Mathe'],
  ['musicclass', 'دَرْسَ الْمُوسِيقَى', 'Musikunterricht'], ['projects', 'الْمَشَارِيعَ', 'Projekte'],
  ['school', 'الْمَدْرَسَةَ', 'die Schule'], ['science', 'الْعُلُومَ', 'Sachunterricht'],
  ['sports', 'الرِّيَاضَةَ', 'Sport'], ['teacher', 'الْمُعَلِّمَ', 'den Lehrer'],
];
export const schoolOptions: IntroOption[] = schoolNames.map(([slug, ar, de], i) => ({
  id: `school-${slug}`,
  ar: `فِي الْمَدْرَسَةِ أُحِبُّ ${ar}.`,
  de: `In der Schule mag ich ${de}.`,
  archiveAr: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/school/${String(i + 1).padStart(2, '0')}.mp3`,
  archiveDe: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/de/school-${slug}.mp3`,
}));
export const ageOptions: IntroOption[] = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((age) => ({
  id: `age-${age}`,
  ar: `أَنَا عُمْرِي ${age} سَنَوَاتٍ.`,
  de: `Ich bin ${age} Jahre alt.`,
  archiveAr: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/ages/${age}.mp3`,
  archiveDe: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/de/age-${age}.mp3`,
}));
export const gradeOptions: IntroOption[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((grade) => ({
  id: `grade-${grade}`,
  ar: `أَنَا فِي الصَّفِّ ${grade}.`,
  de: `Ich gehe in die ${grade}. Klasse.`,
  archiveAr: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/grades/${grade}.mp3`,
  archiveDe: `legacy/RAMEZ-LEGACY-RECOVERY/audio/self-intro/de/grade-${grade}.mp3`,
}));
